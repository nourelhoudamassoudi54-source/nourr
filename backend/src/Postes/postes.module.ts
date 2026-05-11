import { Module } from '@nestjs/common';
import { PostesController } from './postes.controller';
import { PostesService } from './postes.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PostesController],
  providers: [PostesService],
})
export class PostesModule {}