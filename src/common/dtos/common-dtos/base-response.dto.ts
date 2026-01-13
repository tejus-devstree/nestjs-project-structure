import { ApiProperty } from "@nestjs/swagger";

export class BaseResponseDto<T = any> {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 200, description: "HTTP status code" })
  statusCode: number;

  @ApiProperty({ example: "Operation successful" })
  message: string;

  @ApiProperty({ required: false, type: Object })
  data?: T;
}
