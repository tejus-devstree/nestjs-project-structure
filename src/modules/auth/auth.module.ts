import { UsersModule } from "@modules/users/users.module";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Global } from "@nestjs/common";

import { JwtVerificationService } from "../auth/services/jwt-verification.service";
import { TokenHandlerService } from "../auth/services/token-handler.service";
import { UserLookupService } from "../auth/services/user-lookup.service";
import { AuthController } from "./auth.controller";
import { AuthService } from "./services/auth.service";
import { JwtStrategy } from "./jwt.strategy";
import { User, UserSession } from "@common/modules/database";

@Global()
@Module({
  imports: [ConfigModule, UsersModule, JwtModule.register({}), TypeOrmModule.forFeature([User, UserSession])],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, TokenHandlerService, UserLookupService, JwtVerificationService],
  exports: [AuthService, TokenHandlerService, UserLookupService, JwtVerificationService],
})
export class AuthModule {}
