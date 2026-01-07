import { RmqOptions, Transport } from '@nestjs/microservices';
import 'dotenv/config';
export const rabbitMQconfig = (): RmqOptions => ({
  transport: Transport.RMQ,
  options: {
    urls: [process.env.RABBIT_MQ_URL || ''],
    queue: process.env.RABBIT_MQ_QUEUE,
    queueOptions: {
      durable: true,
    },
  },
});
