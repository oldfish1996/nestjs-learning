import { NestFactory } from '@nestjs/core';
import { PipeTestModule } from './pipe-test.module';

async function bootstrap() {
  const app = await NestFactory.create(PipeTestModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
