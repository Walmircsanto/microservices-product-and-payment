import { Body, Controller, Inject, Post } from '@nestjs/common';
import { BuyProductService } from '../service/buy.product.service';
import { BuyProductDtoRequest } from '../dto/buy.product.dto';

@Controller('api/v1/payment')
export class BuyProductController {
  constructor(@Inject() private buyProductService: BuyProductService) {}

  @Post('/buy')
  async buyProduct(@Body() buyProductDtoRequest: BuyProductDtoRequest) {
    return await this.buyProductService.buyProduct(
      buyProductDtoRequest.idProduct,
      buyProductDtoRequest.idUser,
      buyProductDtoRequest.paymentMethod,
    );
  }
}
