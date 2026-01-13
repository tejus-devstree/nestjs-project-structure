import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateSurveyCaseCodeDto {
  @ApiPropertyOptional({ description: "Code identifier", example: "total_score" })
  @IsOptional()
  @IsString({ message: "Code must be a string" })
  @MaxLength(100, { message: "Code must not exceed 100 characters" })
  code?: string;

  @ApiPropertyOptional({ description: "Computed value (can be any JSON type)", example: { score: 85, grade: "A" } })
  @IsOptional()
  value?: any;

  @ApiPropertyOptional({ description: "When the code was computed", example: "2024-01-01T10:00:00Z" })
  @IsOptional()
  @IsString({ message: "Computed at must be a string" })
  computedAt?: string;
}
