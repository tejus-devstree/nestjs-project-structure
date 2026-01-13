import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty } from "class-validator";

export class ForgotPasswordDto {
  @ApiProperty({ example: "john.doe@company.com" })
  @IsEmail()
  @IsNotEmpty()
  email: string;
}
