import { Controller, Get } from '@nestjs/common';
import { EventEmitterService } from './event-emitter.service';

@Controller()
export class EventEmitterController {
  constructor(private readonly eventEmitterService: EventEmitterService) {}

  @Get()
  getHello(): string {
    return this.eventEmitterService.getHello();
  }
}
