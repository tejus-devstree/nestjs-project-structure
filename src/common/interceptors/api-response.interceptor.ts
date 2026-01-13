import { MESSAGE_CODE } from "@common/constants/message-codes";
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

@Injectable()
export class ResponseDtoInterceptor<T> implements NestInterceptor {
  constructor(
    private readonly dtoClass: new (...args: any[]) => T,
    private readonly messageCode: MESSAGE_CODE,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const httpContext = context.switchToHttp();
    const response = httpContext.getResponse();
    const request = httpContext.getRequest();

    // const headerLang = normalizeHeader(request.headers["accept-language"]) || "en";
    // const requestLanguageCode: SupportedLang = isSupportedLang(headerLang) ? headerLang : "en";

    return next.handle().pipe(
      map((responseBody) => {
        const { data, metadata } = responseBody;

        const transformedData = Array.isArray(data)
          ? data.map((d) => plainToInstance(this.dtoClass, d, { excludeExtraneousValues: true }))
          : plainToInstance(this.dtoClass, data, { excludeExtraneousValues: true });

        const finalResponse = {
          success: true,
          statusCode: response.statusCode,
          // message: getMessage(this.messageCode, requestLanguageCode),
          ...(metadata ? { metadata } : {}),
          data: transformedData,
        };

        response.locals.responseBody = finalResponse;
        return finalResponse;
      }),
    );
  }
}
