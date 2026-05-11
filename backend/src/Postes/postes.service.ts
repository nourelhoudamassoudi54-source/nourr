import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PostesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.poste.findMany();
  }

  async create(data: { titre: string; description?: string; departement?: string }) {
    return this.prisma.poste.create({
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.poste.delete({
      where: { id },
    });
  }
  async update(id: number, data: any) {
  return this.prisma.poste.update({
    where: { id },
    data: data,
  });
}
}