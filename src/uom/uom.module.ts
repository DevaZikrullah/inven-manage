import { Module } from '@nestjs/common';
import { UomService } from './uom.service';
import { UomController } from './uom.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Uom } from './uom.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Uom])],
  providers: [UomService],
  controllers: [UomController],
  exports: [UomService],
})
export class UomModule {}
