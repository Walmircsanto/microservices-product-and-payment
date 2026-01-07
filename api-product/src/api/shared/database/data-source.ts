import { Injectable } from '@nestjs/common';
import 'dotenv/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { User } from 'src/api/modules/user/model/user.entity';
import { ProductEntity } from 'src/api/modules/product/model/product.entity';
import { BuyProductUser } from 'src/api/modules/buy-products/model/buy.product';

@Injectable()
export class DatabaseConfigService implements TypeOrmOptionsFactory {
  createTypeOrmOptions(
    connectionName?: string,
  ): Promise<TypeOrmModuleOptions> | TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.POSTGRES_PORT),
      username: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DATABASE,
      entities: [User, ProductEntity, BuyProductUser],
      //migrationsRun: false, // quando true roda toda vez que a aplicação sobe
      synchronize: true,
    };
  }
}
