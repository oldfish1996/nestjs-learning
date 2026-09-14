import { Module } from '@nestjs/common';
import { InterceptorTestController } from './interceptor-test.controller';
import { InterceptorTestService } from './interceptor-test.service';

@Module({
  imports: [],
  controllers: [InterceptorTestController],
  providers: [InterceptorTestService],
})
export class InterceptorTestModule {}
