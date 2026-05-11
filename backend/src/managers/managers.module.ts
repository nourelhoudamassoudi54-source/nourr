import { Module } from '@nestjs/common';
import { ManagersService } from './managers.service';
import { ManagersController } from './managers.controller';
import { PrismaModule } from '../prisma/prisma.module'; // 1. استيراد المودول الخاص ببريسما

@Module({
  imports: [PrismaModule], // 2. إضافة PrismaModule هنا لكي يعمل الـ Service
  controllers: [ManagersController],
  providers: [ManagersService],
})
export class ManagersModule {}