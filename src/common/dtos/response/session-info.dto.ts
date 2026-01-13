import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";

export class SessionInfoDto {
  @ApiProperty({ example: "uuid-123" })
  @Expose()
  id: string;

  @ApiProperty({ example: "device-uuid-12345", required: false })
  @Expose()
  deviceId?: string;

  @ApiProperty({ example: { platform: "ios", version: "15.0" }, required: false, type: Object })
  @Expose()
  deviceInfo?: Record<string, any>;

  @ApiProperty({ example: "192.168.1.1", required: false })
  @Expose()
  ipAddress?: string;

  @ApiProperty({ example: "2024-01-01T10:00:00Z", type: String })
  @Expose()
  lastUsedAt: Date;

  @ApiProperty({ example: "2024-01-01T09:00:00Z", type: String })
  @Expose()
  createdAt: Date;

  @ApiProperty({ example: "2024-01-08T09:00:00Z", type: String })
  @Expose()
  expiresAt: Date;
}
