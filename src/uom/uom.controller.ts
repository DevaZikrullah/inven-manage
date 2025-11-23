import {
  Controller,
  Post,
  Body,
  BadRequestException,
  UseGuards,
} from '@nestjs/common';
import { Get } from '@nestjs/common';
import { UomService } from './uom.service';
import { Uom } from './uom.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('uom')
export class UomController {
  constructor(private uomService: UomService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async findAll(): Promise<Uom[]> {
    return this.uomService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post('create')
  async create(@Body('name') name: string): Promise<Uom> {
    try {
      const uom = await this.uomService.create(name);
      return uom;
    } catch (error) {
      throw new BadRequestException('Failed to create UoM', error.message);
    }
  }
}
