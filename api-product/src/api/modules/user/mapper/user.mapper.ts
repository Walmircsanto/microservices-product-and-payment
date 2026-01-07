import { Injectable } from '@nestjs/common';
import { UserCreateDto } from '../dto/user.create.dto';
import { User } from '../model/user.entity';

@Injectable()
export class UserMapper {
  convertUserDtoForEntity(userCreateDto: UserCreateDto): Partial<User> {
    return {
      name: userCreateDto.name,
      email: userCreateDto.email,
      cpf: userCreateDto.cpf,
      numberCard: userCreateDto.numberCard,
      numBuysProduct: userCreateDto.numBuysProduct,
    };
  }
}
