import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post('register')
  async register(
    @Body('username') username: string,
    @Body('password') password: string,
  ) {
    try {
      const user = await this.usersService.create(username, password);
      return user;
    } catch (error) {
      throw new BadRequestException('Failed to create user', error.message);
    }
  }
}
