import { Resolver, Query } from '@nestjs/graphql';

@Resolver()
export class AppResolver {
  @Query(() => String, {
    description: 'Test query to verify GraphQL is working',
  })
  hello(): string {
    return 'Hello from GraphQL API!';
  }

  @Query(() => String, { description: 'API version information' })
  version(): string {
    return '1.0.0-epic-1';
  }
}
