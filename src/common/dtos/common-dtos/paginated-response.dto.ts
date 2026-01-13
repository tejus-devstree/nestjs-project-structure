import { ApiProperty } from "@nestjs/swagger";

import { BaseResponseDto } from "./base-response.dto";
import { PaginationMetaDto } from "./pagination-meta.dto";

export class PaginatedResponseDto<T> extends BaseResponseDto<T[]> {
  @ApiProperty({ type: PaginationMetaDto, required: false })
  meta?: PaginationMetaDto;
}
