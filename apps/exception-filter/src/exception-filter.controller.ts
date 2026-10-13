import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Post,
} from "@nestjs/common";
import { ExceptionFilterService } from "./exception-filter.service";
import { AaaDto } from "./aaa.dto";

@Controller()
export class ExceptionFilterController {
  constructor(
    private readonly exceptionFilterService: ExceptionFilterService,
  ) {}

  @Get()
  getHello(): string {
    // throw new HttpException("xxx", HttpStatus.BAD_REQUEST);
    throw new BadRequestException("xxx");
    return this.exceptionFilterService.getHello();
  }

  @Post("aaa")
  aaa(@Body() aaaDto: AaaDto) {
    return "aaa";
  }
}
