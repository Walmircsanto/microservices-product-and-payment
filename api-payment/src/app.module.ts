import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CardModule } from './api/modules/card/card.module';
import { NotificationModule } from './api/modules/notification/notification.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseConfigService } from './api/shared/data-source';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CardModule,
    NotificationModule,
    TypeOrmModule.forRootAsync({
      useClass: DatabaseConfigService,
      inject: [DatabaseConfigService],
    }),
    CacheModule.register({ isGlobal: true }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
