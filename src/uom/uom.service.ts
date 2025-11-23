import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Uom } from './uom.entity';

@Injectable()
export class UomService {
  constructor(
    @InjectRepository(Uom)
    private uomRepository: Repository<Uom>,
  ) {}

  async findAll(): Promise<Uom[]> {
    return this.uomRepository.find();
  }

  async findOne(id: number): Promise<Uom | null> {
    return this.uomRepository.findOne({ where: { id } });
  }

  async create(name: string): Promise<Uom> {
    const uom = this.uomRepository.create({ name });
    return this.uomRepository.save(uom);
  }
}
