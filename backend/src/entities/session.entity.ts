import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  Index,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from './user.entity';

@Entity('sessions')
@ObjectType()
export class Session {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id!: string;

  @Column({ name: 'user_id' })
  @Field()
  @Index()
  userId!: string;

  @Column({ name: 'device_id' })
  @Field()
  deviceId!: string;

  @Column({
    type: 'enum',
    enum: ['web', 'ios', 'android', 'windows', 'macos', 'linux'],
  })
  @Field()
  platform!: string;

  @Column({ name: 'refresh_token' })
  refreshToken!: string; // Not exposed in GraphQL

  @Column({ name: 'ip_address' })
  @Field()
  ipAddress!: string;

  @Column({ name: 'user_agent', type: 'text' })
  @Field()
  userAgent!: string;

  @Column({ name: 'last_active' })
  @Field()
  lastActive!: Date;

  @Column({ name: 'expires_at' })
  @Field()
  @Index()
  expiresAt!: Date;

  @CreateDateColumn({ name: 'created_at' })
  @Field()
  createdAt!: Date;

  @ManyToOne(() => User, (user) => user.sessions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;
}
