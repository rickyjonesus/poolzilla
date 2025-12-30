import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import { api } from '@opentelemetry/sdk-node';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();
        const status = exception.getStatus();
        const span = api.trace.getSpan(api.context.active());
        span.setStatus({ code: api.SpanStatusCode.ERROR, message: exception.message })
        span.recordException(exception);

        response
            .status(status)
            .json({
                statusCode: status,
                timestamp: new Date().toISOString(),
                path: request.url,
            });
    }
}