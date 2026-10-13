import { NestFactory } from "@nestjs/core";
import { ExceptionFilterModule } from "./exception-filter.module";
import { HelloFilter } from "./hello.filter";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(ExceptionFilterModule);

  // app.useGlobalFilters(new HelloFilter());

  app.useGlobalPipes(new ValidationPipe());

  await app.listen(process.env.port ?? 3000);
}
bootstrap();
