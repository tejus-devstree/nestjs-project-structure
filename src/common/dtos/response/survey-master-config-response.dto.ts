import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";

import { LenderResponseDto } from "./lender-response.dto";

export class SurveyMasterConfigResponseDto {
  @ApiProperty({ description: "Config ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  id: string;

  @ApiProperty({ description: "Lender ID", example: "550e8400-e29b-41d4-a716-446655440000" })
  @Expose()
  lenderId: string;

  @ApiProperty({ description: "Survey config name", example: "Customer Satisfaction Survey" })
  @Expose()
  name: string;

  @ApiProperty({ description: "Survey config version", example: "1.0.0" })
  @Expose()
  version: string;

  @ApiProperty({ description: "Survey config description", example: "Annual customer satisfaction survey", required: false })
  @Expose()
  description?: string;

  @ApiProperty({ description: "Estimated time to complete", example: "15-20 minutes", required: false })
  @Expose()
  estimatedTime?: string;

  @ApiProperty({ description: "Survey status", example: "DRAFT" })
  @Expose()
  status: string;

  @ApiProperty({ description: "Is this the latest version", example: true })
  @Expose()
  isLatest: boolean;

  @ApiProperty({ description: "File link", required: false })
  @Expose()
  fileLink?: string;

  @ApiPropertyOptional({ type: () => LenderResponseDto })
  @Expose()
  @Type(() => LenderResponseDto)
  lender?: LenderResponseDto;
}
