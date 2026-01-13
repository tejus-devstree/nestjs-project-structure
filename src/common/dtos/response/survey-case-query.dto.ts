import { DASHBOARD_UI_TABS, SURVEY_STATUS } from "@common/constants/constants";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsNumber, IsOptional, IsString } from "class-validator";

export class SurveyCaseQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @ApiPropertyOptional({ example: 1 })
  page?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @ApiPropertyOptional({ example: 10 })
  limit?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ example: "SD-545630" })
  search?: string;

  @ApiPropertyOptional({ example: "in_progress", enum: SURVEY_STATUS, description: "Filter by survey case status" })
  @IsOptional()
  @IsString()
  @IsEnum(SURVEY_STATUS)
  status?: SURVEY_STATUS;

  @ApiPropertyOptional({ example: "today", enum: DASHBOARD_UI_TABS, description: "Filter by dashboard tab" })
  @IsOptional()
  @IsString()
  @IsEnum(DASHBOARD_UI_TABS)
  tab?: DASHBOARD_UI_TABS;
}
