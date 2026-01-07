import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { rabbitMQconfig } from './config/rabbitmq/config.queue.rabbitMQ';
import { createAppRedis } from './config/cache/redis.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.connectMicroservice(rabbitMQconfig());
  app.connectMicroservice(createAppRedis());
  await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
