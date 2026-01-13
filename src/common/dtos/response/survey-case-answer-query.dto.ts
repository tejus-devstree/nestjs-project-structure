import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, Matches } from "class-validator";

import { PaginationDto } from "../common-dtos/pagination.dto";

export class SurveyCaseAnswerQueryDto extends PaginationDto {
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

  @ApiPropertyOptional({ description: "Filter by answer type" })
  @IsOptional()
  @IsString({ message: "Answer type must be a string" })
  answerType?: string;

  @ApiPropertyOptional({ description: "Filter by user who answered" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Answered by must be a valid UUID",
  })
  answeredBy?: string;
}
