import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StatutParcours } from '@prisma/client';

@Injectable()
export class ParcoursService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.parcours.findMany({
      include: {
        salarie: { include: { utilisateur: true } },
        taches: true
      }
    });
  }

  async createParcours(data: any) {
    return this.prisma.parcours.create({
      data: {
        intitule: data.intitule || data.titre,
        salarieId: Number(data.salarieId),
        adminRHId: Number(data.adminRHId),
        statut: StatutParcours.EN_COURS,
        taches: {
          create: [
            { titre: "Accueil RH", description: "Réception du badge", statut: "A_FAIRE" },
            { titre: "Formation initiale", description: "Formation aux outils", statut: "A_FAIRE" },
            { titre: "Intégration équipe", description: "Rencontre équipe", statut: "A_FAIRE" },
            { titre: "Validation manager", description: "Validation du manager", statut: "A_FAIRE" },
            { titre: "Intégration officielle", description: "Confirmation officielle", statut: "A_FAIRE" },
          ]
        }
      },
      include: { taches: true }
    });
  }

  async updateStatut(id: number, statut: string) {
    return this.prisma.parcours.update({
      where: { id },
      data: { statut: statut as StatutParcours }
    });
  }

  async validateParcours(id: number) {
    return this.prisma.parcours.update({
      where: { id },
      data: { statut: StatutParcours.COMPLETE }
    });
  }

  async getParcoursBySalarie(id: number) {
    return this.prisma.parcours.findMany({
      where: { salarieId: id },
      include: { taches: true }
    });
  }
}