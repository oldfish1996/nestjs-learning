import { Injectable } from '@nestjs/common';

@Injectable()
export class InterceptorTestService {
  getHello(): string {
    return 'Hello World!';
  }
}
