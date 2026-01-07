import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../model/user.entity';
import { Repository } from 'typeorm';
import { UserCreateDto } from '../dto/user.create.dto';
import { UserMapper } from '../mapper/user.mapper';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    readonly userRepository: Repository<User>,
    private userMapper: UserMapper,
  ) {}

  async createUser(user: UserCreateDto) {
    if (await this.verifyExistUser(user.email)) {
      throw new BadRequestException('Error creating user');
    }

    if (await this.getUserByNumberCard(user.numberCard)) {
      throw new BadRequestException('Error creating user');
    }

    return this.userRepository.save(
      this.userMapper.convertUserDtoForEntity(user),
    );
  }

  async getAllUser() {
    return this.userRepository.find();
  }

  private async getUserByNumberCard(numberCard: string) {
    return this.userRepository.existsBy({ numberCard });
  }

  async verifyExistUser(email: string) {
    const jogadorExist = await this.userRepository.existsBy({ email });

    if (jogadorExist) return true;
    else return false;
  }

  async getByIdUser(id: string) {
    const user = await this.userRepository.findOneBy({ id });

    if (user) {
      return user;
    }
    throw new InternalServerErrorException('User not found');
  }
}
