import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
  HttpException,
  Inject,
} from "@nestjs/common";
import { Request, Response } from "express";
import { ExceptionFilterService } from "./exception-filter.service";

@Catch(HttpException)
export class HelloFilter implements ExceptionFilter {
  @Inject(ExceptionFilterService)
  private service: ExceptionFilterService;

  catch(exception: HttpException, host: ArgumentsHost) {
    console.log("HelloFilter catch exception:", exception);
    const http = host.switchToHttp();
    const response = http.getResponse<Response>();

    const statusCode = exception.getStatus();

    const res = exception.getResponse() as { message: string[] };

    const message = Array.isArray(res.message)
      ? res.message.join(", ")
      : exception.message;

    response.status(statusCode).json({
      code: statusCode,
      message,
      error: "Bad Request",
      timestamp: new Date().toISOString(),
      eee: this.service.getEEE(),
    });
  }
}
