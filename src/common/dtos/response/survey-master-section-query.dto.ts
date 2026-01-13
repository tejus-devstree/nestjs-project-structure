import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsUUID } from "class-validator";

export class SurveyMasterSectionQueryDto extends PaginationDto {
  @ApiProperty({ description: "Survey master config ID", required: false })
  @IsOptional()
  @IsUUID()
  surveyMasterConfigId?: string;

  @ApiProperty({ description: "Section ID", required: false })
  @IsOptional()
  @IsString()
  sectionId?: string;

  @ApiProperty({ description: "Search by name or description", required: false })
  @IsOptional()
  @IsString()
  declare search?: string;
}
