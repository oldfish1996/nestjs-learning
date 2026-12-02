import { NestFactory } from '@nestjs/core';
import { RequestLogModule } from './request-log.module';

async function bootstrap() {
  const app = await NestFactory.create(RequestLogModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
