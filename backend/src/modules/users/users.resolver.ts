import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { User } from '../../entities/user.entity';
import { UsersService } from './users.service';
import { UpdateProfileInput } from './dto/update-profile.input';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../../decorators/current-user.decorator';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Mutation(() => User, { description: 'Set unique username for current user' })
  @UseGuards(JwtAuthGuard)
  async setUsername(
    @Args('username') username: string,
    @CurrentUser() user: { userId: string },
  ): Promise<User> {
    return this.usersService.setUsername(user.userId, username);
  }

  @Mutation(() => User, { description: 'Update user profile' })
  @UseGuards(JwtAuthGuard)
  async updateProfile(
    @Args('input') input: UpdateProfileInput,
    @CurrentUser() user: { userId: string },
  ): Promise<User> {
    return this.usersService.updateProfile(user.userId, input);
  }

  @Query(() => User, { description: 'Get user profile by ID' })
  async getProfile(@Args('userId') userId: string): Promise<User> {
    return this.usersService.getProfile(userId);
  }

  @Query(() => User, { nullable: true, description: 'Search user by username' })
  async searchByUsername(
    @Args('username') username: string,
  ): Promise<User | null> {
    return this.usersService.searchByUsername(username);
  }

  @Query(() => Boolean, { description: 'Check if username is available' })
  async checkUsernameAvailability(
    @Args('username') username: string,
  ): Promise<boolean> {
    return this.usersService.checkUsernameAvailability(username);
  }

  @Mutation(() => [User], { description: 'Sync contacts from phone' })
  @UseGuards(JwtAuthGuard)
  async syncContacts(
    @Args({ name: 'phoneNumbers', type: () => [String] })
    phoneNumbers: string[],
    @CurrentUser() user: { userId: string },
  ): Promise<User[]> {
    return this.usersService.syncContacts(user.userId, phoneNumbers);
  }

  @Mutation(() => Boolean, { description: 'Add contact manually' })
  @UseGuards(JwtAuthGuard)
  async addContact(
    @Args('userId') contactUserId: string,
    @CurrentUser() user: { userId: string },
  ): Promise<boolean> {
    return this.usersService.addContact(user.userId, contactUserId);
  }

  @Mutation(() => Boolean, { description: 'Remove contact' })
  @UseGuards(JwtAuthGuard)
  async removeContact(
    @Args('userId') contactUserId: string,
    @CurrentUser() user: { userId: string },
  ): Promise<boolean> {
    return this.usersService.removeContact(user.userId, contactUserId);
  }

  @Query(() => [User], { description: 'Get user contacts' })
  @UseGuards(JwtAuthGuard)
  async getContacts(@CurrentUser() user: { userId: string }): Promise<User[]> {
    return this.usersService.getContacts(user.userId);
  }
}
