import { USER_ROLE } from "@common/constants/constants";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Length, Matches, MinLength } from "class-validator";

export class CreateUserDto {
  @ApiProperty({ example: "john.doe@example.com", description: "User email address" })
  @IsEmail({}, { message: "Invalid email format" })
  @IsNotEmpty({ message: "Email is required" })
  email: string;

  @ApiProperty({ example: "Password123!", description: "User password (min 8 characters)" })
  @IsString()
  @MinLength(8, { message: "Password must be at least 8 characters long" })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: "Password must contain at least one uppercase letter, one lowercase letter, and one number",
  })
  @IsNotEmpty({ message: "Password is required" })
  password: string;

  @ApiProperty({ example: "John Doe", description: "User full name" })
  @IsString()
  @IsNotEmpty({ message: "Full name is required" })
  @Length(2, 255, { message: "Full name must be between 2 and 255 characters" })
  fullName: string;

  @ApiPropertyOptional({ example: "+1234567890", description: "User phone number" })
  @IsOptional()
  @IsString()
  @Length(10, 20, { message: "Phone number must be between 10 and 20 characters" })
  phone?: string;

  @ApiProperty({ example: USER_ROLE.SURVEYOR, enum: USER_ROLE, description: "User role" })
  @IsEnum(USER_ROLE, { message: "Invalid role" })
  @IsNotEmpty({ message: "Role is required" })
  role: USER_ROLE;

  @ApiPropertyOptional({ example: true, description: "Is user active", default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
