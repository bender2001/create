import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { MercuriusDriver, MercuriusDriverConfig } from '@nestjs/mercurius';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/User.entity';
import { UserResolver } from './resolvers/User.resolver';
import { UserService } from './services/User.service';
import 'dotenv/config';

@Module({
  imports: [
    // TypeORM Configuration
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [User],
      synchronize: false, // IMPORTANT: Use migrations in production
      logging: process.env.NODE_ENV === 'development',
    }),

    // TypeORM Features
    TypeOrmModule.forFeature([User]),

    // Mercurius GraphQL Configuration (Code-First)
    GraphQLModule.forRoot<MercuriusDriverConfig>({
      driver: MercuriusDriver,
      graphiql: true,
      autoSchemaFile: true, // Code-first: auto-generate schema
      path: process.env.GRAPHQL_PATH || '/graphql',
      subscription: true,
    }),
  ],
  providers: [UserResolver, UserService],
})
export class AppModule {}
