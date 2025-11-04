import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import sharp from 'sharp';
import { User } from '../../entities/user.entity';
import { Contact } from '../../entities/contact.entity';
import { UpdateProfileInput } from './dto/update-profile.input';
import { In } from 'typeorm';

@Injectable()
export class UsersService {
  private s3Client: S3Client;

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Contact)
    private contactRepository: Repository<Contact>,
  ) {
    // Initialize S3 client for profile photos
    this.s3Client = new S3Client({
      region: process.env.S3_REGION || 'auto',
      endpoint: process.env.S3_ENDPOINT,
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY || '',
        secretAccessKey: process.env.S3_SECRET_KEY || '',
      },
    });
  }

  async setUsername(userId: string, username: string): Promise<User> {
    // Validate username format
    const usernameRegex = /^[a-zA-Z0-9_]{5,32}$/;
    if (!usernameRegex.test(username)) {
      throw new BadRequestException({
        code: 'USERNAME_INVALID',
        message:
          'Username must be 5-32 characters (alphanumeric and underscore only)',
      });
    }

    // Check uniqueness
    const existing = await this.userRepository.findOne({ where: { username } });
    if (existing) {
      throw new BadRequestException({
        code: 'USERNAME_TAKEN',
        message: 'Username is already taken',
      });
    }

    // Update user
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.username = username;
    return this.userRepository.save(user);
  }

  async updateProfile(
    userId: string,
    input: UpdateProfileInput,
  ): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (input.displayName) {
      user.displayName = input.displayName;
    }

    if (input.bio !== undefined) {
      user.bio = input.bio;
    }

    return this.userRepository.save(user);
  }

  async uploadProfilePhoto(
    userId: string,
    fileBuffer: Buffer,
  ): Promise<string> {
    // Resize and optimize image
    const optimized = await sharp(fileBuffer)
      .resize(512, 512, {
        fit: 'cover',
        position: 'center',
      })
      .jpeg({ quality: 85 })
      .toBuffer();

    // Upload to S3
    const key = `profile-photos/${userId}-${Date.now()}.jpg`;

    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: process.env.S3_BUCKET,
        Key: key,
        Body: optimized,
        ContentType: 'image/jpeg',
      }),
    );

    // Return CDN URL
    const cdnUrl = `${process.env.S3_CDN_URL || process.env.S3_ENDPOINT}/${process.env.S3_BUCKET}/${key}`;

    // Update user's profile photo URL
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (user) {
      user.profilePhotoUrl = cdnUrl;
      await this.userRepository.save(user);
    }

    return cdnUrl;
  }

  async getProfile(userId: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async searchByUsername(username: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { username } });
  }

  async checkUsernameAvailability(username: string): Promise<boolean> {
    const existing = await this.userRepository.findOne({ where: { username } });
    return !existing;
  }

  async syncContacts(userId: string, phoneNumbers: string[]): Promise<User[]> {
    // Find registered users matching phone numbers
    const matchedUsers = await this.userRepository.find({
      where: { phoneNumber: In(phoneNumbers) },
    });

    // Create contact relationships (only for new contacts)
    for (const matchedUser of matchedUsers) {
      if (matchedUser.id !== userId) {
        const existingContact = await this.contactRepository.findOne({
          where: { userId, contactUserId: matchedUser.id },
        });

        if (!existingContact) {
          const contact = this.contactRepository.create({
            userId,
            contactUserId: matchedUser.id,
          });
          await this.contactRepository.save(contact);
        }
      }
    }

    return matchedUsers;
  }

  async addContact(userId: string, contactUserId: string): Promise<boolean> {
    const contact = this.contactRepository.create({
      userId,
      contactUserId,
    });
    await this.contactRepository.save(contact);
    return true;
  }

  async removeContact(userId: string, contactUserId: string): Promise<boolean> {
    await this.contactRepository.delete({ userId, contactUserId });
    return true;
  }

  async getContacts(userId: string): Promise<User[]> {
    const contacts = await this.contactRepository.find({
      where: { userId },
      relations: ['contactUser'],
    });

    return contacts.map((c) => c.contactUser);
  }
}
