import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  // دالة تجيب كل الموظفين
  async getAllSalaries() {
    return this.prisma.salarie.findMany();
  }
}