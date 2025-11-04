import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { Contact } from '../../entities/contact.entity';
import { UsersService } from './users.service';
import { UsersResolver } from './users.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([User, Contact])],
  providers: [UsersService, UsersResolver],
  exports: [UsersService],
})
export class UsersModule {}
