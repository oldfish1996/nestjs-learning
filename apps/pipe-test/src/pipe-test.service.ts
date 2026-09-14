import { Injectable } from '@nestjs/common';

@Injectable()
export class PipeTestService {
  getHello(): string {
    return 'Hello World!';
  }
}
