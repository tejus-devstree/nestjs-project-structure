import { SURVEY_STATUS } from "@common/constants/constants";
import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsOptional, IsString, Matches } from "class-validator";

export class SurveyCaseSessionQueryDto extends PaginationDto {
  @ApiPropertyOptional({
    description: "Filter by client ID",
    example: "550e8400-e29b-41d4-a716-446655440000",
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "lenderId must be a valid UUID format",
  })
  lenderId?: string;

  @ApiPropertyOptional({
    description: "Filter by user ID",
    example: "550e8400-e29b-41d4-a716-446655440000",
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "userId must be a valid UUID format",
  })
  userId?: string;

  @ApiPropertyOptional({ description: "Filter by status", enum: SURVEY_STATUS, example: SURVEY_STATUS.ACTIVE })
  @IsOptional()
  @IsEnum(SURVEY_STATUS)
  status?: SURVEY_STATUS;

  @ApiPropertyOptional({
    description: "Filter by device ID",
    example: "DEVICE_12345",
  })
  @IsOptional()
  @IsString()
  deviceId?: string;
}
