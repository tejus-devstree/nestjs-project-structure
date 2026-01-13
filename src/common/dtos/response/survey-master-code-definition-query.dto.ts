import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsUUID } from "class-validator";

export class SurveyMasterCodeDefinitionQueryDto extends PaginationDto {
  @ApiProperty({ description: "Survey master config ID", required: false })
  @IsOptional()
  @IsUUID()
  surveyMasterConfigId?: string;

  @ApiProperty({ description: "Code identifier", required: false })
  @IsOptional()
  @IsString()
  code?: string;
}
