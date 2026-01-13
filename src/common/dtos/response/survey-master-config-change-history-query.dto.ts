import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsUUID } from "class-validator";

export class SurveyMasterConfigChangeHistoryQueryDto extends PaginationDto {
  @ApiProperty({ description: "Survey master config ID", required: false })
  @IsOptional()
  @IsUUID()
  surveyMasterConfigId?: string;

  @ApiProperty({ description: "Version number", required: false })
  @IsOptional()
  @IsString()
  version?: string;

  @ApiProperty({ description: "Changed by user ID", required: false })
  @IsOptional()
  @IsUUID()
  changedBy?: string;
}
