import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, Matches } from "class-validator";

import { PaginationDto } from "../common-dtos/pagination.dto";

export class SurveyCaseCodeQueryDto extends PaginationDto {
  @ApiPropertyOptional({ description: "Filter by session ID" })
  @IsOptional()
  @Matches(/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/, {
    message: "Session ID must be a valid UUID",
  })
  sessionId?: string;

  @ApiPropertyOptional({ description: "Filter by code identifier" })
  @IsOptional()
  @IsString({ message: "Code must be a string" })
  code?: string;
}
