import { Injectable } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory } from '@nestjs/microservices';
import { rabbitMQconfig } from '../config.queue.rabbitMQ';
import { BuyProductQueue } from 'src/api/modules/buy-products/dto/buy.request.dto.queue';

@Injectable()
export class ProducerService {
  private client: ClientProxy;

  constructor() {
    this.client = ClientProxyFactory.create(rabbitMQconfig());
  }

  async sendMessage(key: string, data: BuyProductQueue) {
    return this.client.emit(key, data);
  }
}
