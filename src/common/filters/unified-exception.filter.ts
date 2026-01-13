import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { Request, Response } from "express";

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly enableLogs: boolean;

  constructor(enableLogs?: boolean | string) {
    this.enableLogs = enableLogs === true || enableLogs === "true";
  }

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const { status, isHttpException } = this.getStatusInfo(exception);

    // Log only if flag enabled
    if (this.enableLogs) {
      if (isHttpException) {
        this.logHttpException(exception, request, status);
      } else {
        this.logInternalException(exception, request);
      }
    }
    const responseBody = this.buildResponseBody(exception, request, status, isHttpException);
    response.status(status).json(responseBody);
  }

  // ---------------------
  // MARK: Helpers
  // ---------------------

  // MARK: Response builder
  private buildResponseBody(exception: any, request: Request, status: number, isHttpException: boolean) {
    const messageUnknown = isHttpException ? exception?.response.message : null;
    const messages = Array.isArray(messageUnknown) ? messageUnknown : typeof messageUnknown === "string" ? [messageUnknown] : ["Internal server error"];
    const message = messages[0];

    return {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      error: isHttpException ? exception.name : exception.name || "UnknownError",
      message,
      messages,
      data: {},
    };
  }

  private getStatusInfo(exception: any) {
    const isHttpException = exception instanceof HttpException;
    const status = isHttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    return { status, isHttpException };
  }

  // MARK: HTTP Exceptions
  private logHttpException(exception: HttpException, request: Request, status: number) {
    console.log(`⚠️ [HTTP Exception] ${status} Error occurred:`);
    console.log(`⚠️ Request URL: ${request.method} ${request.url}`);
    console.log(`⚠️ Request headers:`, JSON.stringify(request.headers));
    console.log(`⚠️ Request body:`, JSON.stringify(request.body));
    console.log(`⚠️ Error message:`, exception.message);

    if (status === 401) {
      this.logAuthError(exception, request);
    }
  }

  // MARK: Auth logs (401)
  private logAuthError(exception: HttpException, request: Request) {
    console.log(`⚠️ 401 UNAUTHORIZED ERROR DETAILS:`);
    console.log(`⚠️ Auth header:`, request.headers.authorization ? "Present (hidden)" : "Missing");
    console.log(`⚠️ User in request:`, request.user ? "Present" : "Missing");

    const reason = (exception as any).response?.message;
    if (reason) {
      console.log(`⚠️ Auth failure reason:`, reason);
    }
  }

  // MARK: Internal Exceptions (non-HTTP)
  private logInternalException(exception: any, request: Request) {
    console.log(`❌ [Global Exception] Uncaught error:`);
    console.log(`❌ Request URL: ${request.method} ${request.url}`);
    console.log(`❌ Error message:`, exception.message);
    console.log(`❌ Stack trace:`, exception.stack);
  }
}
