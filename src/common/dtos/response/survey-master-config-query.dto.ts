import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsOptional, IsUUID } from "class-validator";

export enum SurveyStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

export class SurveyMasterConfigQueryDto extends PaginationDto {
  @ApiProperty({ description: "Client ID", required: false })
  @IsOptional()
  @IsUUID()
  @ApiProperty({ description: "Lender ID", required: false })
  @IsOptional()
  @IsUUID()
  lenderId?: string;

  @ApiProperty({ description: "Survey status", enum: SurveyStatus, required: false })
  @IsOptional()
  @IsEnum(SurveyStatus)
  status?: SurveyStatus;

  @ApiProperty({ description: "Filter by latest versions only", required: false })
  @IsOptional()
  @IsBoolean()
  isLatest?: boolean;
}
