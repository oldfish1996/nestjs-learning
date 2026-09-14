import { Module } from '@nestjs/common';
import { PipeTestController } from './pipe-test.controller';
import { PipeTestService } from './pipe-test.service';

@Module({
  imports: [],
  controllers: [PipeTestController],
  providers: [PipeTestService],
})
export class PipeTestModule {}
