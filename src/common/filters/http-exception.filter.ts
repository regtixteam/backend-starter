import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response, Request } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException
        ? exception.getResponse()
        : { message: 'Internal server error' };

    // 1. Extract the specific error message (e.g., "A user with this email already exists")
    const errorMessage =
      typeof exceptionResponse === 'object' && 'message' in exceptionResponse
        ? Array.isArray(exceptionResponse['message'])
          ? exceptionResponse['message'][0] // Handle validation arrays
          : exceptionResponse['message']
        : exceptionResponse;

    // 2. Extract the general error category (e.g., "Conflict", "Bad Request")
    const errorCategory =
      typeof exceptionResponse === 'object' && 'error' in exceptionResponse
        ? exceptionResponse['error']
        : 'Error';

    response.status(status).json({
      errors: {
        details: errorMessage,
      },
      message: {
        code: this.getErrorCode(status),
        // 3. Set the text to the actual error message instead of the category
        text: errorMessage,
      },
    });
  }

  private getErrorCode(status: number): string {
    switch (status) {
      case 400:
        return 'VALIDATION_ERROR';
      case 401:
        return 'AUTH_FAILED';
      case 403:
        return 'FORBIDDEN';
      case 404:
        return 'NOT_FOUND';
      case 409:
        return 'DATA_CONFLICT';
      default:
        return 'SYSTEM_ERROR';
    }
  }
}
