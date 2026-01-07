import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './api/modules/user/user.module';
import { ProductModule } from './api/modules/product/product.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseConfigService } from './api/shared/database/data-source';
import { BuyProductsModule } from './api/modules/buy-products/buy-products.module';

@Module({
  imports: [
    UserModule,
    ProductModule,
    TypeOrmModule.forRootAsync({
      useClass: DatabaseConfigService,
      inject: [DatabaseConfigService],
    }),
    BuyProductsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
