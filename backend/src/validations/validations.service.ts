import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ValidationsService {
  constructor(private prisma: PrismaService) {}

  async findByStatut(statut: string) {
    return this.prisma.utilisateur.findMany({
      where: { statutValidation: statut },
      include: {
        salarie: {
          include: { poste: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async valider(id: number, role: string) {
    await this.prisma.utilisateur.update({
      where: { id },
      data: {
        statutValidation: 'valide',
        actif: true,
        motifRefus: null,
        role: role as any,
      }
    });

    if (role === 'MANAGER') {
      const existing = await this.prisma.manager.findUnique({
        where: { utilisateurId: id }
      });
      if (!existing) {
        await this.prisma.manager.create({
          data: { utilisateurId: id }
        });
      }
    }

    if (role === 'SALARIE') {
      const existing = await this.prisma.salarie.findUnique({
        where: { utilisateurId: id }
      });
      if (!existing) {
        const adminRH = await this.prisma.adminRH.findFirst();
        if (adminRH) {
          await this.prisma.salarie.create({
            data: {
              utilisateurId: id,
              adminRHId: adminRH.id,
            }
          });
        }
      }
    }

    return { message: 'Utilisateur validé avec succès' };
  }

  async refuser(id: number, motif: string) {
    await this.prisma.utilisateur.update({
      where: { id },
      data: {
        statutValidation: 'refuse',
        actif: false,
        motifRefus: motif,
      }
    });
    return { message: 'Dossier refusé' };
  }
}