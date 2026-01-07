import { Injectable } from '@nestjs/common';
import { ProductEntity } from '../model/product.entity';
import { ProductCreateDto } from '../dto/product.create.dto';

@Injectable()
export class ProductMapper {
  productDtoToEntity(productDto: ProductCreateDto): Partial<ProductEntity> {
    return {
      name: productDto.name,
      price: productDto.price,
      quantStock: productDto.quantStock,
      description: productDto.description,
    };
  }

  productEntityToReponse(product: ProductEntity) {
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantStock: product.quantStock,
    };
  }
}
