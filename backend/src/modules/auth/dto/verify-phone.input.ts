import { InputType, Field } from '@nestjs/graphql';
import { IsString, Matches, Length } from 'class-validator';

@InputType()
export class VerifyPhoneInput {
  @Field()
  @IsString()
  @Matches(/^\+[1-9]\d{1,14}$/, {
    message: 'Phone number must be in E.164 format',
  })
  phoneNumber!: string;

  @Field()
  @IsString()
  @Length(6, 6, { message: 'Verification code must be 6 digits' })
  @Matches(/^\d{6}$/, { message: 'Code must contain only digits' })
  code!: string;
}
