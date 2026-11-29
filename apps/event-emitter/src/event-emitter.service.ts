import { Injectable } from '@nestjs/common';

@Injectable()
export class EventEmitterService {
  getHello(): string {
    return 'Hello World!';
  }
}
