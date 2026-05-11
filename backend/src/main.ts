import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // السطر هذا هو "صمام الأمان" اللي يخلي الفرونتند يكلم الباكند
  app.enableCors(); 

  // الباكند يخدم على البورت 5000
  await app.listen(5000);
  console.log('Application is running on: http://localhost:5000');
}

bootstrap();