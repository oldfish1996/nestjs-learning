import { NestFactory } from '@nestjs/core';
import { InterceptorTestModule } from './interceptor-test.module';

async function bootstrap() {
  const app = await NestFactory.create(InterceptorTestModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
