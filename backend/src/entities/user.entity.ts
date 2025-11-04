import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Session } from './session.entity';

@Entity('users')
@ObjectType()
export class User {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id!: string;

  @Column({ name: 'phone_number', unique: true })
  @Field()
  @Index()
  phoneNumber!: string;

  @Column({ unique: true, nullable: true })
  @Field({ nullable: true })
  @Index()
  username?: string;

  @Column({ name: 'display_name' })
  @Field()
  displayName!: string;

  @Column({ nullable: true })
  @Field({ nullable: true })
  bio?: string;

  @Column({ name: 'profile_photo_url', nullable: true })
  @Field({ nullable: true })
  profilePhotoUrl?: string;

  @Column({ name: 'two_fa_enabled', default: false })
  @Field()
  twoFaEnabled!: boolean;

  @Column({ name: 'two_fa_secret', nullable: true })
  twoFaSecret?: string;

  @CreateDateColumn({ name: 'created_at' })
  @Field()
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  @Field()
  updatedAt!: Date;

  @Column({ name: 'last_seen', nullable: true })
  @Field({ nullable: true })
  lastSeen?: Date;

  @OneToMany(() => Session, (session) => session.user, { cascade: true })
  sessions!: Session[];
}
