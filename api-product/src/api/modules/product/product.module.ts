import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from './model/product.entity';
import { ProductService } from './service/product.service';
import { ProductMapper } from './mapper/product.mapper';
import { ProductController } from './controller/product.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ProductEntity])],
  exports: [],
  providers: [ProductService, ProductMapper],
  controllers: [ProductController],
})
export class ProductModule {}
