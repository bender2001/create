import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TerminusModule } from '@nestjs/terminus';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './health/health.controller';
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
    TerminusModule,
  ],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}
