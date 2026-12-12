
import { Global, Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";

import { HashingServiceProtocol } from "./hash/hashing.service.js";
import { BcryptService } from "./hash/bcrypt.service.js";
import { AuthService } from "./auth.service.js";
import { AuthController } from "./auth.controller.js";
import { PrismaModule } from "../prisma/prisma.module.js";
import jwtConfig from "./config/jwt.config.js";
import { TwoFactorService } from "./two-factor.service.js";
import { PasswordResetService } from "./password-reset.service.js";
import { MailModule } from "../mail/mail.module.js"; // ADICIONADO

@Global()
@Module({
  imports: [
    PrismaModule,

    ConfigModule.forFeature(jwtConfig),

    JwtModule.registerAsync(jwtConfig.asProvider()),

    MailModule, // ADICIONADO
  ],

  providers: [
    {
      provide: HashingServiceProtocol,
      useClass: BcryptService,
    },
    AuthService,
    PasswordResetService,
    TwoFactorService,
  ],

  exports: [
    HashingServiceProtocol,
    JwtModule,
    ConfigModule,
    TwoFactorService,
  ],

  controllers: [AuthController],
})
export class AuthModule {}
