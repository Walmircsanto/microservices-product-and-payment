import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Card } from './model/card.model';
import { CardService } from './service/card.service';
import { CardController } from './controller/card.controller';
import { EmailService } from '../notification/service/email.service';

@Module({
  imports: [TypeOrmModule.forFeature([Card])],
  controllers: [CardController],
  providers: [CardService, EmailService],
  exports: [],
})
export class CardModule {}
