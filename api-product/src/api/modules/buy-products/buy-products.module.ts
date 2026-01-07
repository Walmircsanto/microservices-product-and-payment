import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from '../product/model/product.entity';
import { User } from '../user/model/user.entity';
import { BuyProductUser } from './model/buy.product';
import { BuyProductService } from './service/buy.product.service';
import { BuyProductController } from './controller/buy.product.controller';
import { ProducerService } from 'src/api/config/rabbitmq/service/producer';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProductEntity]),
    TypeOrmModule.forFeature([User]),
    TypeOrmModule.forFeature([BuyProductUser]),
  ],
  controllers: [BuyProductController],
  providers: [BuyProductService, ProducerService],
})
export class BuyProductsModule {}
