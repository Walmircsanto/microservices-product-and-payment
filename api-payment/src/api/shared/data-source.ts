import { Injectable } from '@nestjs/common';
import 'dotenv/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { Card } from '../modules/card/model/card.model';

@Injectable()
export class DatabaseConfigService implements TypeOrmOptionsFactory {
  createTypeOrmOptions(
    connectionName?: string,
  ): Promise<TypeOrmModuleOptions> | TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: process.env.BD_HOST || 'localhost',
      port: Number(process.env.BD_PORT),
      username: process.env.BD_USER,
      password: process.env.BD_PASSWORD,
      database: process.env.BD_DATABASE,
      entities: [Card],
      //migrationsRun: false, // quando true roda toda vez que a aplicação sobe
      synchronize: true,
    };
  }
}
