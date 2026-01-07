import { Body, Controller, Inject, Post } from '@nestjs/common';
import { CardService } from '../service/card.service';
import { CardCreateRequestDto } from '../dto/card.create.request.dto';
import { CardCreateWithBalanceRequestDto } from '../dto/card.create.with.balance';
import { EventPattern } from '@nestjs/microservices';
import { BuyProductQueue } from '../dto/buy.request.dt.queue';

@Controller('api/v1/card')
export class CardController {
  constructor(@Inject() private cardService: CardService) {}

  @Post('/save')
  async createCard(@Body() card: CardCreateRequestDto) {
    return await this.cardService.createCard(card);
  }

  @Post('/save-with-balance')
  async createCardWithBalance(@Body() card: CardCreateWithBalanceRequestDto) {
    return await this.cardService.createCardWithBalance(card);
  }

  @EventPattern('process_payment_queue')
  async handleMessage(data: BuyProductQueue) {
    return await this.cardService.processPaymentCard(data);
  }
}
