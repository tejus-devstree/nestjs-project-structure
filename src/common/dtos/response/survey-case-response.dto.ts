import { ApiExpose } from "@common/decorators/api-expose.decorator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";

import { CreateSurveyCaseDto } from "../request/create-survey-case.dto";
import { SurveyMasterConfigResponseDto } from "./survey-master-config-response.dto";
import { UserResponseDto } from "./user-response.dto";

export class SurveyCaseResponseDto extends CreateSurveyCaseDto {
  @ApiProperty()
  @ApiExpose()
  id: string;

  @ApiProperty({ type: () => SurveyMasterConfigResponseDto })
  @ApiExpose()
  @Type(() => SurveyMasterConfigResponseDto)
  surveyMasterConfig: SurveyMasterConfigResponseDto;

  @ApiProperty({ type: () => UserResponseDto })
  @ApiExpose()
  @Type(() => UserResponseDto)
  surveyor: UserResponseDto;

  @ApiPropertyOptional({ example: "2025-11-01T10:00:00Z" })
  @ApiExpose()
  submittedAt?: Date;

  @ApiPropertyOptional({ example: "Mr. Matt Harris" })
  @ApiExpose()
  appointmentContact?: string;

  @ApiPropertyOptional({ example: "073434534543" })
  @ApiExpose()
  appointmentContactNumber?: string;
}
