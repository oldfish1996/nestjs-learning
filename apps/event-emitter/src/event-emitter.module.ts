import { Module } from "@nestjs/common";
import { EventEmitterController } from "./event-emitter.controller";
import { EventEmitterService } from "./event-emitter.service";
import { EventEmitterModule } from "@nestjs/event-emitter";
import { AaaModule } from './aaa/aaa.module';
import { BbbModule } from './bbb/bbb.module';

@Module({
  imports: [EventEmitterModule.forRoot(), AaaModule, BbbModule],
  controllers: [EventEmitterController],
  providers: [EventEmitterService],
})
export class MainEventEmitterModule {}
