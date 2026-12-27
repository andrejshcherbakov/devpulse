import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { type Request, type Response } from 'express';

import { type ApiErrorResponse } from '@devpulse/lib';

interface ResolvedException {
  status: number;
  message: string;
  details?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function safeStringify(value: unknown, fallback: string): string {
  try {
    const serialized: unknown = JSON.stringify(value);
    return typeof serialized === 'string' ? serialized : fallback;
  } catch {
    return fallback;
  }
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  public catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    const { status, message, details } = this.resolveException(exception);

    const body: ApiErrorResponse = {
      success: false,
      error: {
        code: status,
        message,
        ...(details !== undefined && { details }),
      },
      timestamp: new Date().toISOString(),
      path: request.path,
    };

    if (status >= 500) {
      this.logger.error(
        `${request.method} ${request.path} → ${String(status)}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    }

    response.status(status).json(body);
  }

  private resolveException(exception: unknown): ResolvedException {
    if (!(exception instanceof HttpException)) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Internal server error',
      };
    }

    const status = exception.getStatus();
    const raw: unknown = exception.getResponse();

    if (typeof raw === 'string') {
      return { status, message: raw };
    }

    if (isRecord(raw)) {
      const { message } = raw;

      // Nest's ValidationPipe returns `{ statusCode, message: string[], error }`.
      if (Array.isArray(message)) {
        return { status, message: 'Validation failed', details: message };
      }

      // Most common case: a string. Return as-is, no coercion.
      if (typeof message === 'string') {
        return { status, message };
      }

      if (message !== undefined && message !== null) {
        return { status, message: safeStringify(message, `HTTP ${String(status)}`) };
      }
    }

    return {
      status,
      message: safeStringify(raw, `HTTP ${String(status)}`),
    };
  }
}
