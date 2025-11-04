import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { MercuriusDriver, MercuriusDriverConfig } from '@nestjs/mercurius';
import { TerminusModule } from '@nestjs/terminus';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppResolver } from './app.resolver';
import { AppGateway } from './app.gateway';
import { HealthController } from './health/health.controller';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { User } from './entities/user.entity';
import { Session } from './entities/session.entity';
import { Contact } from './entities/contact.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        url: process.env.DATABASE_URL,
        entities: [User, Session, Contact],
        synchronize: false, // Use migrations
        autoLoadEntities: true,
        ssl: process.env.NODE_ENV === 'production',
        extra: {
          max: 20, // Connection pool size
          connectionTimeoutMillis: 10000,
        },
        retryAttempts: 10,
        retryDelay: 3000,
      }),
    }),
    GraphQLModule.forRoot<MercuriusDriverConfig>({
      driver: MercuriusDriver,
      graphiql: process.env.NODE_ENV === 'development',
      autoSchemaFile: true, // Code-first schema generation
      sortSchema: true,
    }),
    TerminusModule,
    AuthModule,
    UsersModule,
  ],
  controllers: [AppController, HealthController],
  providers: [AppService, AppResolver, AppGateway],
})
export class AppModule {}
