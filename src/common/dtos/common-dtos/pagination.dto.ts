import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsInt, IsOptional, IsString, Max, Min } from "class-validator";
export class PaginationDto {
  @ApiPropertyOptional({ example: 1, description: "Page number (default: 1)" })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({ example: 10, description: "Number of records per page (default: 10)" })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 10;

  @ApiPropertyOptional({ example: "India", description: "Search keyword (optional)" })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: "Enable/disable pagination", type: Boolean, default: true })
  @IsOptional()
  pagination?: boolean | string;
}
