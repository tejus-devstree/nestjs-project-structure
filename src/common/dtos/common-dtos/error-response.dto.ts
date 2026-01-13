import { ApiProperty } from "@nestjs/swagger";

abstract class BaseErrorDto {
  @ApiProperty({ example: false })
  success: boolean;

  @ApiProperty({ example: "2023-11-22T10:00:00.000Z" })
  timestamp: string;

  @ApiProperty({ example: "/api/v1/users" })
  path: string;

  @ApiProperty({ example: {}, type: Object })
  data: Record<string, any>;
}

export class ErrorResponseDto extends BaseErrorDto {
  @ApiProperty({ example: 400 })
  statusCode: number;

  @ApiProperty({ example: "BadRequestException" })
  error: string;

  @ApiProperty({ example: "Validation failed" })
  message: string;

  @ApiProperty({ example: ["email must be an email", "password is too short"], type: [String] })
  messages: string[];
}

export class InternalServerErrorDto extends BaseErrorDto {
  @ApiProperty({ example: 500 })
  statusCode: number;

  @ApiProperty({ example: "InternalServerErrorException" })
  error: string;

  @ApiProperty({ example: "Internal server error" })
  message: string;

  @ApiProperty({ example: ["Internal server error"], type: [String] })
  messages: string[];
}

export class UnauthorizedErrorDto extends BaseErrorDto {
  @ApiProperty({ example: 401 })
  statusCode: number;

  @ApiProperty({ example: "UnauthorizedException" })
  error: string;

  @ApiProperty({ example: "No authorization header found" })
  message: string;

  @ApiProperty({ example: ["No authorization header found"], type: [String] })
  messages: string[];
}

export class BadRequestErrorDto extends BaseErrorDto {
  @ApiProperty({ example: 400 })
  statusCode: number;

  @ApiProperty({ example: "BadRequestException" })
  error: string;

  @ApiProperty({ description: "Single error message OR generic type", example: "Invalid email" })
  message: string;

  @ApiProperty({
    description: "Multiple messages OR array of generic type",
    isArray: true,
    example: ["email must be an email", "password is too short"],
  })
  messages: string[];
}

export class ConflictErrorDto extends BaseErrorDto {
  @ApiProperty({ example: 409 })
  statusCode: number;

  @ApiProperty({ example: "ConflictException" })
  error: string;

  @ApiProperty({ example: "Resource already exists" })
  message: string;

  @ApiProperty({ example: ["Resource already exists"], type: [String] })
  messages: string[];
}
