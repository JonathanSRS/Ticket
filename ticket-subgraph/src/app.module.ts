import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.modules';
import { AuthModule } from './auth/auth.module';
import { APP_GUARD } from '@nestjs/core';
import { seconds, ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // Config throttlers padrão
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: seconds(60), limit: 10 }],
    }),
    UserModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      //throttler para toda aplicação
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
