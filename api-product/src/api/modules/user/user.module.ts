import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './model/user.entity';
import { UserService } from './service/user.service';
import { UserController } from './controller/user.controller';
import { UserMapper } from './mapper/user.mapper';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  exports: [],
  providers: [UserService, UserMapper],
  controllers: [UserController],
})
export class UserModule {}
