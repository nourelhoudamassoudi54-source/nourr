import { Module } from '@nestjs/common';
import { SalariesService } from './salaries.service';
import { SalariesController } from './salaries.controller';
import { PrismaModule } from '../prisma/prisma.module'; // المسار لازم يكون صحيح

@Module({
  imports: [PrismaModule], // هذي اللي تخلي الباكند يكلم الداتابيز
  controllers: [SalariesController],
  providers: [SalariesService],
})
export class SalariesModule {}