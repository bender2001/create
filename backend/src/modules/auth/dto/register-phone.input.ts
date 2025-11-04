import { InputType, Field } from '@nestjs/graphql';
import { IsString, Matches } from 'class-validator';

@InputType()
export class RegisterPhoneInput {
  @Field()
  @IsString()
  @Matches(/^\+[1-9]\d{1,14}$/, {
    message: 'Phone number must be in E.164 format (e.g., +12345678900)',
  })
  phoneNumber!: string;
}
