import { join } from "node:path";

import { ConfigModule } from "@common/modules/config/config.module";
import { DatabaseModule } from "@common/modules/database/database.module";
import { LoggerModule } from "@common/modules/logger/logger.module";
import { StartupService } from "@common/services/startup.service";
import { Module } from "@nestjs/common";
import { ServeStaticModule } from "@nestjs/serve-static";

import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
@Module({
  imports: [ServeStaticModule.forRoot({ rootPath: join(__dirname, "..", "static") }), ConfigModule, DatabaseModule, LoggerModule, AuthModule, UsersModule],
  controllers: [],
  providers: [StartupService],
})
export class AppModule {}
