import { MESSAGE_CODE } from "@common/constants/message-codes";
import { getMessage } from "@common/utils/message.util";
import { applyDecorators, HttpCode, HttpStatus, UseInterceptors } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiExtraModels,
  ApiInternalServerErrorResponse,
  ApiResponse,
  ApiUnauthorizedResponse,
  getSchemaPath,
} from "@nestjs/swagger";

import { BaseResponseDto } from "../dtos/common-dtos/base-response.dto";
import { BadRequestErrorDto, ConflictErrorDto, InternalServerErrorDto, UnauthorizedErrorDto } from "../dtos/common-dtos/error-response.dto";
import { ResponseDtoInterceptor } from "../interceptors/api-response.interceptor";

export enum ResponseType {
  OBJECT = "object",
  ARRAY = "array",
  PAGINATED = "paginated",
}

export function ApiResponseDto(
  dto: any,
  status: number,
  messageCode: MESSAGE_CODE,
  responseType: ResponseType = ResponseType.OBJECT,
  apiPossibleErrors: Array<HttpStatus> = [],
) {
  const isArray = responseType === ResponseType.ARRAY || responseType === ResponseType.PAGINATED;
  const isPaginated = responseType === ResponseType.PAGINATED;
  const optionalErrors: any = [];
  const extraModels = dto ? [BaseResponseDto, dto] : [BaseResponseDto];

  if (apiPossibleErrors.includes(HttpStatus.BAD_REQUEST)) optionalErrors.push(ApiBadRequestResponse({ description: "Bad Request", type: BadRequestErrorDto }));
  if (apiPossibleErrors.includes(HttpStatus.CONFLICT)) optionalErrors.push(ApiConflictResponse({ description: "Conflict", type: ConflictErrorDto }));

  return applyDecorators(
    HttpCode(status),
    UseInterceptors(new ResponseDtoInterceptor(dto, messageCode)),
    ApiExtraModels(...extraModels),
    ApiResponse({
      status,
      description: getMessage(messageCode),
      schema: dto
        ? {
            allOf: [
              { $ref: getSchemaPath(BaseResponseDto) },
              {
                properties: {
                  message: { type: "string", example: getMessage(messageCode) },
                  ...(isPaginated && {
                    metadata: {
                      type: "object",
                      properties: {
                        page: { type: "number", example: 1 },
                        limit: { type: "number", example: 10 },
                        totalCount: { type: "number", example: 0 },
                        totalPages: { type: "number", example: 0 },
                      },
                    },
                  }),
                  data: isArray ? { type: "array", items: { $ref: getSchemaPath(dto) } } : { $ref: getSchemaPath(dto) },
                },
              },
            ],
          }
        : {
            type: "object",
            properties: {
              message: { type: "string", example: getMessage(messageCode) },
            },
          },
    }),
    ApiUnauthorizedResponse({ description: "Forbidden", type: UnauthorizedErrorDto }),
    ApiInternalServerErrorResponse({ description: "Internal Server Error", type: InternalServerErrorDto }),
    ...optionalErrors,
  );
}
