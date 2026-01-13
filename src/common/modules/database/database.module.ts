import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule, TypeOrmModuleOptions } from "@nestjs/typeorm";
import { DataSource } from "typeorm";

import { dataSourceOptions } from "./datasource";

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => {
        const nodeEnv = configService.get<string>("NODE_ENV");
        const isProduction = nodeEnv === "production";
        const isDevelopment = nodeEnv === "development";

        return {
          ...dataSourceOptions,
          // Override with runtime config if needed
          url: configService.get<string>("DATABASE_URL"),
          autoLoadEntities: true,
          ssl: isProduction ? { rejectUnauthorized: false } : false,
        } as TypeOrmModuleOptions;
      },
      dataSourceFactory: async (options) => {
        // Create and initialize the data source
        const dataSource = new DataSource(options!);
        await dataSource.initialize();
        return dataSource;
      },
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
