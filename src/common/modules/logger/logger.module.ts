import { Module } from "@nestjs/common";
import { LoggerModule as PinoLoggerModule } from "nestjs-pino";

@Module({
  imports: [
    PinoLoggerModule.forRoot({
      pinoHttp: {
        level: "debug",
        transport: {
          targets: [
            {
              target: "pino-pretty",
              level: "debug",
              options: {
                colorize: true,
                singleLine: false,
                ignore: "pid,hostname",
                translateTime: "HH:MM:ss.l",
              },
            },
          ],
        },
        redact: ["req.headers.authorization"],
        autoLogging: {
          ignore: (req) => false,
        },
        serializers: {
          req: (req) => ({
            id: req.id,
            method: req.method,
            url: req.url,
            body: req.raw.body,
          }),
          res: (res) => ({
            statusCode: res.statusCode,
            responseBody: res.raw?.locals?.responseBody,
          }),
        },
      },
    }),
  ],
  exports: [PinoLoggerModule],
})
export class LoggerModule {}
