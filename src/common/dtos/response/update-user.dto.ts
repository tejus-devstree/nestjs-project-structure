import { USER_ROLE } from "@common/constants/constants";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsEmail, IsEnum, IsOptional, IsString, Length, Matches, MinLength } from "class-validator";

export class UpdateUserDto {
  @ApiPropertyOptional({ example: "john.doe@example.com", description: "User email address" })
  @IsOptional()
  @IsEmail({}, { message: "Invalid email format" })
  email?: string;

  @ApiPropertyOptional({ example: "NewPassword123!", description: "User password (min 8 characters)" })
  @IsOptional()
  @IsString()
  @MinLength(8, { message: "Password must be at least 8 characters long" })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: "Password must contain at least one uppercase letter, one lowercase letter, and one number",
  })
  password?: string;

  @ApiPropertyOptional({ example: "John Doe", description: "User full name" })
  @IsOptional()
  @IsString()
  @Length(2, 255, { message: "Full name must be between 2 and 255 characters" })
  fullName?: string;

  @ApiPropertyOptional({ example: "+1234567890", description: "User phone number" })
  @IsOptional()
  @IsString()
  @Length(10, 20, { message: "Phone number must be between 10 and 20 characters" })
  phone?: string;

  @ApiPropertyOptional({ example: USER_ROLE.SURVEYOR, enum: USER_ROLE, description: "User role" })
  @IsOptional()
  @IsEnum(USER_ROLE, { message: "Invalid role" })
  role?: USER_ROLE;

  @ApiPropertyOptional({ example: true, description: "Is user active" })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
