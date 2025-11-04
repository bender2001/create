import { Resolver, Mutation, Args, Context, Query } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterPhoneInput } from './dto/register-phone.input';
import { VerifyPhoneInput } from './dto/verify-phone.input';
import { RegisterResponse } from './dto/register-response.dto';
import { AuthResponse } from './dto/auth-response.dto';
import { Session } from '../../entities/session.entity';
import { JwtAuthGuard } from './jwt-auth.guard';
import { CurrentUser } from '../../decorators/current-user.decorator';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => RegisterResponse, {
    description: 'Register a phone number and send SMS verification code',
  })
  async registerPhone(
    @Args('phoneNumber') phoneNumber: string,
  ): Promise<RegisterResponse> {
    const input = new RegisterPhoneInput();
    input.phoneNumber = phoneNumber;
    return this.authService.registerPhone(input);
  }

  @Mutation(() => AuthResponse, {
    description: 'Verify phone number with SMS code and create user account',
  })
  async verifyPhone(
    @Args('input') input: VerifyPhoneInput,
    @Context()
    context: {
      reply: { request: { ip: string; headers: Record<string, string> } };
    },
  ): Promise<AuthResponse> {
    const ipAddress = context.reply.request.ip || 'unknown';
    const userAgent = context.reply.request.headers['user-agent'] || 'unknown';
    return this.authService.verifyPhone(input, ipAddress, userAgent);
  }

  // Story 1.7: Session Management
  @Query(() => [Session], {
    description: 'Get active sessions for current user',
  })
  @UseGuards(JwtAuthGuard)
  async getActiveSessions(
    @CurrentUser() user: { userId: string },
  ): Promise<Session[]> {
    return this.authService.getActiveSessions(user.userId);
  }

  @Mutation(() => Boolean, { description: 'Revoke a specific session' })
  @UseGuards(JwtAuthGuard)
  async revokeSession(
    @Args('sessionId') sessionId: string,
    @CurrentUser() user: { userId: string },
  ): Promise<boolean> {
    return this.authService.revokeSession(user.userId, sessionId);
  }

  @Mutation(() => AuthResponse, { description: 'Refresh access token' })
  async refreshToken(
    @Args('refreshToken') refreshToken: string,
  ): Promise<AuthResponse> {
    return this.authService.refreshToken(refreshToken);
  }

  // Story 1.8: Two-Factor Authentication
  @Mutation(() => String, { description: 'Enable 2FA and get QR code' })
  @UseGuards(JwtAuthGuard)
  async enable2FA(@CurrentUser() user: { userId: string }): Promise<string> {
    const result = await this.authService.enable2FA(user.userId);
    return result.qrCodeUrl;
  }

  @Mutation(() => Boolean, { description: 'Verify 2FA token' })
  @UseGuards(JwtAuthGuard)
  async verify2FA(
    @Args('token') token: string,
    @CurrentUser() user: { userId: string },
  ): Promise<boolean> {
    return this.authService.verify2FA(user.userId, token);
  }

  @Mutation(() => Boolean, { description: 'Disable 2FA' })
  @UseGuards(JwtAuthGuard)
  async disable2FA(
    @Args('token') token: string,
    @CurrentUser() user: { userId: string },
  ): Promise<boolean> {
    return this.authService.disable2FA(user.userId, token);
  }
}
