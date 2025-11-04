import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Redis } from 'ioredis';
import * as bcrypt from 'bcrypt';
import * as speakeasy from 'speakeasy';
import * as QRCode from 'qrcode';
import twilio from 'twilio';
import { User } from '../../entities/user.entity';
import { Session } from '../../entities/session.entity';
import { RegisterPhoneInput } from './dto/register-phone.input';
import { VerifyPhoneInput } from './dto/verify-phone.input';
import { RegisterResponse } from './dto/register-response.dto';
import { AuthResponse } from './dto/auth-response.dto';

@Injectable()
export class AuthService {
  private twilioClient: twilio.Twilio;
  private redis: Redis;

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Session)
    private sessionRepository: Repository<Session>,
    private jwtService: JwtService,
  ) {
    // Initialize Twilio client
    this.twilioClient = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN,
    );

    // Initialize Redis client
    this.redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
  }

  async registerPhone(input: RegisterPhoneInput): Promise<RegisterResponse> {
    const { phoneNumber } = input;

    // Check rate limiting (max 3 SMS per hour)
    const rateLimitKey = `verification:ratelimit:${phoneNumber}`;
    const count = await this.redis.incr(rateLimitKey);

    if (count === 1) {
      await this.redis.expire(rateLimitKey, 3600); // 1 hour
    }

    if (count > 3) {
      throw new BadRequestException({
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many SMS requests. Please try again later.',
      });
    }

    // Generate 6-digit verification code
    const code = Math.floor(Math.random() * 900000 + 100000).toString();

    // Store code in Redis with 10-minute expiration
    const codeKey = `verification:${phoneNumber}`;
    await this.redis.setex(codeKey, 600, code); // 10 minutes

    // Send SMS via Twilio
    try {
      await this.twilioClient.messages.create({
        to: phoneNumber,
        from: process.env.TWILIO_PHONE_NUMBER,
        body: `Your Telegram Clone verification code is: ${code}. Valid for 10 minutes.`,
      });
    } catch {
      throw new BadRequestException({
        code: 'SMS_SEND_FAILED',
        message: 'Failed to send SMS. Please try again.',
      });
    }

    // Always return success (don't reveal if phone exists)
    return {
      success: true,
      message: 'Verification code sent to your phone',
    };
  }

  async verifyPhone(
    input: VerifyPhoneInput,
    ipAddress: string,
    userAgent: string,
  ): Promise<AuthResponse> {
    const { phoneNumber, code } = input;

    // Get stored code from Redis
    const codeKey = `verification:${phoneNumber}`;
    const storedCode = await this.redis.get(codeKey);

    if (!storedCode) {
      throw new UnauthorizedException({
        code: 'CODE_EXPIRED',
        message: 'Verification code expired or not found',
      });
    }

    if (storedCode !== code) {
      throw new UnauthorizedException({
        code: 'CODE_INVALID',
        message: 'Invalid verification code',
      });
    }

    // Delete code from Redis (single use)
    await this.redis.del(codeKey);

    // Create or find user
    let user = await this.userRepository.findOne({ where: { phoneNumber } });

    if (!user) {
      // Create new user with default display name
      user = this.userRepository.create({
        phoneNumber,
        displayName: phoneNumber.slice(-4), // Default: last 4 digits
        twoFaEnabled: false,
      });
      await this.userRepository.save(user);
    }

    // Generate device ID
    const deviceId = this.generateDeviceId();

    // Create session
    const refreshToken = this.generateRandomToken();
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);

    const session = this.sessionRepository.create({
      userId: user.id,
      deviceId,
      platform: this.detectPlatform(userAgent),
      refreshToken: hashedRefreshToken,
      ipAddress,
      userAgent,
      lastActive: new Date(),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    });
    await this.sessionRepository.save(session);

    // Generate JWT tokens
    const accessToken = this.jwtService.sign(
      {
        sub: user.id,
        phoneNumber: user.phoneNumber,
        sessionId: session.id,
      },
      { expiresIn: '15m' },
    );

    return {
      accessToken,
      refreshToken, // Return unhashed token to client
      user,
    };
  }

  private generateDeviceId(): string {
    return `device-${Date.now()}-${Math.random().toString(36).substring(7)}`;
  }

  private generateRandomToken(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  private detectPlatform(userAgent: string): string {
    const ua = userAgent.toLowerCase();
    if (ua.includes('iphone') || ua.includes('ipad')) return 'ios';
    if (ua.includes('android')) return 'android';
    if (ua.includes('windows')) return 'windows';
    if (ua.includes('mac')) return 'macos';
    if (ua.includes('linux')) return 'linux';
    return 'web';
  }

  // Story 1.7: Session Management
  async getActiveSessions(userId: string): Promise<Session[]> {
    return this.sessionRepository.find({
      where: { userId },
      order: { lastActive: 'DESC' },
    });
  }

  async revokeSession(userId: string, sessionId: string): Promise<boolean> {
    const result = await this.sessionRepository.delete({
      id: sessionId,
      userId,
    });
    return (result.affected ?? 0) > 0;
  }

  async refreshToken(oldRefreshToken: string): Promise<AuthResponse> {
    // Find session by refresh token (compare hashed)
    const sessions = await this.sessionRepository.find();
    let validSession: Session | null = null;

    for (const session of sessions) {
      const isValid = await bcrypt.compare(
        oldRefreshToken,
        session.refreshToken,
      );
      if (isValid) {
        validSession = session;
        break;
      }
    }

    if (!validSession) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // Check expiration
    if (new Date() > validSession.expiresAt) {
      await this.sessionRepository.delete({ id: validSession.id });
      throw new UnauthorizedException('Refresh token expired');
    }

    // Get user
    const user = await this.userRepository.findOne({
      where: { id: validSession.userId },
    });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Generate new tokens
    const newRefreshToken = this.generateRandomToken();
    const hashedRefreshToken = await bcrypt.hash(newRefreshToken, 10);

    // Update session
    validSession.refreshToken = hashedRefreshToken;
    validSession.lastActive = new Date();
    await this.sessionRepository.save(validSession);

    // Generate new access token
    const accessToken = this.jwtService.sign(
      {
        sub: user.id,
        phoneNumber: user.phoneNumber,
        sessionId: validSession.id,
      },
      { expiresIn: '15m' },
    );

    return {
      accessToken,
      refreshToken: newRefreshToken,
      user,
    };
  }

  // Story 1.8: Two-Factor Authentication
  async enable2FA(
    userId: string,
  ): Promise<{ secret: string; qrCodeUrl: string; backupCodes: string[] }> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Generate TOTP secret
    const secret = speakeasy.generateSecret({
      name: `TelegramClone:${user.username || user.phoneNumber}`,
      length: 32,
    });

    // Generate QR code
    const qrCodeUrl = await QRCode.toDataURL(secret.otpauth_url || '');

    // Generate backup codes
    const backupCodes = Array.from({ length: 10 }, () =>
      Math.random().toString(36).substring(2, 10).toUpperCase(),
    );

    // Store secret (encrypted - for now just base32)
    user.twoFaSecret = secret.base32;
    user.twoFaEnabled = false; // Pending verification
    await this.userRepository.save(user);

    return {
      secret: secret.base32,
      qrCodeUrl,
      backupCodes,
    };
  }

  async verify2FA(userId: string, token: string): Promise<boolean> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user || !user.twoFaSecret) {
      throw new BadRequestException('2FA not set up');
    }

    const isValid = speakeasy.totp.verify({
      secret: user.twoFaSecret,
      encoding: 'base32',
      token,
      window: 2,
    });

    if (isValid) {
      user.twoFaEnabled = true;
      await this.userRepository.save(user);
    }

    return isValid;
  }

  async disable2FA(userId: string, token: string): Promise<boolean> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user || !user.twoFaEnabled) {
      throw new BadRequestException('2FA not enabled');
    }

    const isValid = speakeasy.totp.verify({
      secret: user.twoFaSecret!,
      encoding: 'base32',
      token,
      window: 2,
    });

    if (!isValid) {
      throw new UnauthorizedException('Invalid 2FA token');
    }

    user.twoFaEnabled = false;
    delete user.twoFaSecret;
    await this.userRepository.save(user);

    return true;
  }
}
