import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, Matches } from "class-validator";

import { PaginationDto } from "../common-dtos/pagination.dto";

export class SurveyCaseAttachmentQueryDto extends PaginationDto {
  @ApiPropertyOptional({ description: "Filter by session ID" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Session ID must be a valid UUID",
  })
  sessionId?: string;

  @ApiPropertyOptional({ description: "Filter by question ID" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Question ID must be a valid UUID",
  })
  questionId?: string;

  @ApiPropertyOptional({ description: "Filter by file type" })
  @IsOptional()
  @IsString({ message: "File type must be a string" })
  fileType?: string;

  @ApiPropertyOptional({ description: "Filter by user who uploaded" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Uploaded by must be a valid UUID",
  })
  uploadedBy?: string;
}
