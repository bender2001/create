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

@Entity('contacts')
@ObjectType()
export class Contact {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id!: string;

  @Column({ name: 'user_id' })
  @Field()
  @Index()
  userId!: string;

  @Column({ name: 'contact_user_id' })
  @Field()
  @Index()
  contactUserId!: string;

  @CreateDateColumn({ name: 'created_at' })
  @Field()
  createdAt!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'contact_user_id' })
  contactUser!: User;
}
