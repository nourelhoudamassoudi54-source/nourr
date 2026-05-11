import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TachesService {
  constructor(private prisma: PrismaService) {}

  async findByParcours(parcoursId: number) {
    return this.prisma.tache.findMany({
      where: { parcoursId },
      // نحينا commentaires و ordre خاطر موش في الـ Schema
    });
  }

  async findOne(id: number) {
    const tache = await this.prisma.tache.findUnique({
      where: { id },
    });
    if (!tache) throw new NotFoundException('Tâche non trouvée');
    return tache;
  }

  async create(data: any) {
    return this.prisma.tache.create({
      data: {
        titre: data.titre,
        description: data.description,
        parcoursId: data.parcoursId,
        statut: 'A_FAIRE',
        termine: false,
      },
    });
  }

  async update(id: number, data: any) {
    return this.prisma.tache.update({
      where: { id },
      data: {
        titre: data.titre,
        description: data.description,
        statut: data.statut,
        commentaire: data.commentaire, // في الـ Schema اسمو مفرد commentaire
      },
    });
  }

  async terminer(id: number) {
    const tache = await this.prisma.tache.update({
      where: { id },
      data: { termine: true, statut: 'TERMINE' },
    });

    // تحديث الـ progression متاع الـ Parcours
    const taches = await this.prisma.tache.findMany({
      where: { parcoursId: tache.parcoursId },
    });
    
    const terminees = taches.filter(t => t.termine).length;
    const progression = Math.round((terminees / taches.length) * 100);

    await this.prisma.parcours.update({
      where: { id: tache.parcoursId },
      data: { progression },
    });

    return tache;
  }

  async remove(id: number) {
    await this.prisma.tache.delete({ where: { id } });
    return { message: 'Tâche supprimée' };
  }
}