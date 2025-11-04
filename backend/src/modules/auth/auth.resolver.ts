import { Resolver, Mutation, Args, Context } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { RegisterPhoneInput } from './dto/register-phone.input';
import { VerifyPhoneInput } from './dto/verify-phone.input';
import { RegisterResponse } from './dto/register-response.dto';
import { AuthResponse } from './dto/auth-response.dto';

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
}
