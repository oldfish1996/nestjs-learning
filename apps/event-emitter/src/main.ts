import { NestFactory } from "@nestjs/core";
import { MainEventEmitterModule } from "./event-emitter.module";

async function bootstrap() {
  const app = await NestFactory.create(MainEventEmitterModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
