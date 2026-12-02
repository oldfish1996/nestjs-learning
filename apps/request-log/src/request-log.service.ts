import { Injectable } from '@nestjs/common';

@Injectable()
export class RequestLogService {
  getHello(): string {
    return 'Hello World!';
  }
}
