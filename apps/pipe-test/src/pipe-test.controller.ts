import {
  Controller,
  Get,
  HttpStatus,
  ParseBoolPipe,
  ParseIntPipe,
  Post,
  Query,
  Body,
  ValidationPipe,
} from "@nestjs/common";
import { PipeTestService } from "./pipe-test.service";
import { Ddd } from "./dto/ddd.dto";

@Controller()
export class PipeTestController {
  constructor(private readonly pipeTestService: PipeTestService) {}

  @Get()
  getHello(@Query("aaa", ParseIntPipe) aaa: string): string {
    return `aaa: ${aaa}`;
    // return this.pipeTestService.getHello();
  }

  @Get("bbb")
  getBbb(
    @Query(
      "bbb",
      // 自定义转换失败的状态码
      new ParseIntPipe({
        errorHttpStatusCode: HttpStatus.NOT_FOUND,
      }),
    )
    bbb: string,
  ): string {
    return `bbb: ${bbb}`;
  }

  @Get("ccc")
  getCcc(
    @Query("ccc", ParseBoolPipe)
    ccc: string,
  ): string {
    return `ccc: ${ccc}; typeof ccc: ${typeof ccc}`;
  }

  @Post("ddd")
  ddd(@Body(new ValidationPipe()) obj: Ddd) {
    console.log("obj:", obj);
  }
}
