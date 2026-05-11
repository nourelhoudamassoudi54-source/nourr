import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
  }

  // 💡 AJOUTE CECI : Ferme la connexion proprement lors du reload de NestJS
  async onModuleDestroy() {
    await this.$disconnect();
  }
}