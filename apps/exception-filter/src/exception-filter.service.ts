import { Injectable } from '@nestjs/common';

@Injectable()
export class ExceptionFilterService {
  getHello(): string {
    return 'Hello World!';
  }

  getEEE() {
    return 'EEE';
  }
}
