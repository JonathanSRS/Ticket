import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.modules';
import { AuthModule } from './auth/auth.module';
import { APP_GUARD } from '@nestjs/core';
import { seconds, ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { MailerModule } from '@nestjs-modules/mailer';
import { PugAdapter } from '@nestjs-modules/mailer/dist/adapters/pug.adapter';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // Config throttlers padrão
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: seconds(60), limit: 10 }],
    }),
    MailerModule.forRoot({
      transport: {
        host: process.env.HOST_SMTP,
        port: 465,
        secure: true,
        auth: {
          user: process.env.USER_SMTP,
          pass: process.env.PASSWORD_SMTP,
        },
      },
      defaults: {
        from: '"No Reply" <noreply@example.com>',
      },
      template: {
        dir: __dirname + '/templates',
        adapter: new PugAdapter(),
        options: {
          strict: true,
        },
      },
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
