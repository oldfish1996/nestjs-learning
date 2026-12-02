import { Controller, Get } from '@nestjs/common';
import { RequestLogService } from './request-log.service';

@Controller()
export class RequestLogController {
  constructor(private readonly requestLogService: RequestLogService) {}

  @Get()
  getHello(): string {
    return this.requestLogService.getHello();
  }
}
