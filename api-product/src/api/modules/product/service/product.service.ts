import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { ProductEntity } from '../model/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductCreateDto } from '../dto/product.create.dto';
import { ProductMapper } from '../mapper/product.mapper';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
    private productMapper: ProductMapper,
  ) {}

  async createProduct(product: ProductCreateDto) {
    const productCreated = await this.productRepository.save(
      this.productMapper.productDtoToEntity(product),
    );

    return this.productMapper.productEntityToReponse(productCreated);
  }

  async getByIdProduct(id: string) {
    const product = await this.productRepository.findOne({
      where: { id },
    });
    console.log(product?.buyProducts);
    if (product) {
      return product;
    }
    throw new InternalServerErrorException('Product not found');
  }
}
