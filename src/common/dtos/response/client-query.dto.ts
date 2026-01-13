import { PaginationDto } from "@common/dtos/common-dtos/pagination.dto";
import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsBoolean, IsOptional, IsString } from "class-validator";

export class ClientQueryDto extends PaginationDto {
  @ApiProperty({ description: "Filter by active status", example: true, required: false })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === "true" || value === true)
  isActive?: boolean;

  @ApiProperty({ description: "Filter by client code", example: "ACME", required: false })
  @IsOptional()
  @IsString()
  code?: string;
}
