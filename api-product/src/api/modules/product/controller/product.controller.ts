import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import { ProductService } from '../service/product.service';
import { ProductCreateDto } from '../dto/product.create.dto';

@Controller('api/v1/product')
export class ProductController {
  constructor(@Inject() private productService: ProductService) {}

  @Post('/save')
  async createProduct(@Body() product: ProductCreateDto) {
    return await this.productService.createProduct(product);
  }

  @Get(':idProduct')
  async getByIdProduct(@Param('idProduct') id: string) {
    return this.productService.getByIdProduct(id);
  }
}
