import {
  Controller,
  Request,
  Post,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.strategy';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Request() req) {
    try {
      const user = await this.authService.login(req.user);
      return user;
    } catch (error) {
      throw new BadRequestException('Failed to create user', error.message);
    }
  }
}
