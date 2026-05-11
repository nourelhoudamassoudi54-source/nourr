import { Module } from '@nestjs/common';
import { ParcoursController } from './parcours.controller';
import { ParcoursService } from './parcours.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [ParcoursController],
  providers: [ParcoursService, PrismaService],
})
export class ParcoursModule {}