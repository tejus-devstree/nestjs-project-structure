import { ApiProperty } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

export class UserDataDto {
  @ApiProperty({ example: "uuid-123" })
  @Expose()
  id: string;

  @ApiProperty({ example: "john.doe@company.com" })
  @Expose()
  email: string;

  @ApiProperty({ example: "John Doe" })
  @Expose()
  fullName: string;

  @ApiProperty({ example: "surveyor" })
  @Expose()
  role: string;

  @ApiProperty({ example: "+1234567890", required: false })
  @Expose()
  phone?: string;

  @ApiProperty({ example: true })
  @Expose()
  isActive: boolean;
}

export class LoginResponseDto {
  @ApiProperty({ example: "eyJhbGciOiJIUzI1NiIsInR5cCI6..." })
  @Expose()
  accessToken: string;

  @ApiProperty({ example: 3600, description: "Access token expiration time in seconds" })
  @Expose()
  expiresIn: number;

  @ApiProperty({ type: UserDataDto })
  @Expose()
  @Type(() => UserDataDto)
  user: UserDataDto;
}
