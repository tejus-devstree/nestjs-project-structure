import { validateEnvironment } from "@common/config/environment.config";
import { Module } from "@nestjs/common";
import { ConfigModule as NestConfigModule } from "@nestjs/config";

@Module({
  imports: [NestConfigModule.forRoot({ isGlobal: true, validate: validateEnvironment })],
  exports: [NestConfigModule],
})
export class ConfigModule {}
