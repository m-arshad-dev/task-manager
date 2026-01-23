import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //removes any properties
      forbidNonWhitelisted: true, //give error for unknown fields
      transform: true, //coverts the incoming requests into the class instances
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
