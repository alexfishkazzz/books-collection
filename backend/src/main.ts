import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // CORS not strictly needed with Vite proxy, but useful for direct testing
  app.enableCors();
  await app.listen(3000);
  console.log('NestJS server running on http://localhost:3000');
}
bootstrap();
