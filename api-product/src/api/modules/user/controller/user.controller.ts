import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import { UserService } from '../service/user.service';
import { UserCreateDto } from '../dto/user.create.dto';

@Controller('api/v1/user')
export class UserController {
  constructor(@Inject() private userService: UserService) {}

  @Post('/save')
  async createUser(@Body() user: UserCreateDto) {
    console.log('Usuariooo: ', user);
    return await this.userService.createUser(user);
  }

  @Get()
  async getAllusers() {
    return await this.userService.getAllUser();
  }

  @Get('user/:idUser')
  async getUserById(@Param('idUser') id: string) {
    return await this.userService.getByIdUser(id);
  }
}
