import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";

export class LoginDto {
  @ApiProperty({ example: "john.doe@company.com" })
  @IsEmail()
  email: string;

  @ApiProperty({ example: "StrongP@ssw0rd" })
  @IsString()
  @IsNotEmpty()
  @Length(6, 100)
  password: string;
}

export class LoginUserDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: "John Doe" })
  fullName: string;

  @ApiProperty({ example: "john.doe@company.com" })
  email: string;

  @ApiProperty({ example: "developer" })
  role: string;
}

export class LoginResponseDto {
  @ApiProperty({ example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." })
  token: string;

  @ApiProperty({ type: LoginUserDto })
  user: LoginUserDto;
}

export class ChangePasswordDto {
  @ApiProperty({ example: "john.doe@company.com" })
  @IsEmail()
  email: string;

  @ApiProperty({ example: "OldP@ssw0rd" })
  @IsString()
  @IsNotEmpty()
  @Length(6, 100)
  oldPassword: string;

  @ApiProperty({ example: "NewStrongP@ssw0rd" })
  @IsString()
  @IsNotEmpty()
  @Length(6, 100)
  newPassword: string;
}
