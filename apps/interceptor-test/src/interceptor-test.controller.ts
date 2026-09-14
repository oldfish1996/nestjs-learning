import { Controller, Get, UseInterceptors } from "@nestjs/common";
import { InterceptorTestService } from "./interceptor-test.service";
import { AaaInterceptor } from "./aaa.interceptor";
import { MapTestInterceptor } from "./map-test.interceptor";

@Controller()
export class InterceptorTestController {
  constructor(
    private readonly interceptorTestService: InterceptorTestService,
  ) {}

  @Get()
  @UseInterceptors(AaaInterceptor)
  @UseInterceptors(MapTestInterceptor)
  getHello(): string {
    return this.interceptorTestService.getHello();
  }
}
