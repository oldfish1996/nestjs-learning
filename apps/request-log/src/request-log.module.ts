import { Module } from "@nestjs/common";
import { RequestLogController } from "./request-log.controller";
import { RequestLogService } from "./request-log.service";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { RequestLogInterceptor } from "./request-log.interceptor";
import { HttpModule } from "@nestjs/axios";

@Module({
  imports: [
    HttpModule.register({
      timeout: 3000,
    }),
  ],
  controllers: [RequestLogController],
  providers: [
    RequestLogService,
    {
      provide: APP_INTERCEPTOR,
      useClass: RequestLogInterceptor,
    },
  ],
})
export class RequestLogModule {}
