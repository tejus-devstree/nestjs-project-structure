import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, Length } from "class-validator";

export class ChangePasswordDto {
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
