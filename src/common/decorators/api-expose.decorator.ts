import { applyDecorators } from "@nestjs/common";
import { ApiProperty, ApiPropertyOptions } from "@nestjs/swagger";
import { Expose } from "class-transformer";

export function ApiExpose(options?: ApiPropertyOptions) {
  return applyDecorators(ApiProperty(options), Expose());
}
