import { ApiProperty } from "@nestjs/swagger";

export class LogoutResponseDto {
  @ApiProperty({ description: "Empty object as response data", example: {}, type: Object })
  data: Record<string, never>;

  @ApiProperty({ description: "Message code describing the result", example: "LOGOUT_SUCCESS" })
  message: string;
}
