import { Module } from "@nestjs/common";
import { APP_FILTER } from "@nestjs/core";
import { ExceptionFilterController } from "./exception-filter.controller";
import { ExceptionFilterService } from "./exception-filter.service";
import { HelloFilter } from "./hello.filter";

@Module({
  imports: [],
  controllers: [ExceptionFilterController],
  providers: [
    ExceptionFilterService,
    {
      provide: APP_FILTER,
      useClass: HelloFilter,
    },
  ],
})
export class ExceptionFilterModule {}
