import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
 
@Injectable()
export class DocumentsService {
  constructor(private prisma: PrismaService) {}
 
  // userId ici = Utilisateur.id (envoyé par le frontend)
  // On résout d'abord le Salarie.id correspondant (FK réelle)
  private async resolveSalarieId(utilisateurId: number): Promise<number> {
    const salarie = await this.prisma.salarie.findUnique({
      where: { utilisateurId },
      select: { id: true },
    });
    if (!salarie) {
      throw new Error(`Aucun salarié trouvé pour l'utilisateur ${utilisateurId}`);
    }
    return salarie.id;
  }
 
  // ✅ Upload + sauvegarde en BDD
  async saveFiles(utilisateurId: number, files: Express.Multer.File[]) {
    if (!files || files.length === 0) {
      return { message: 'Aucun fichier', files: [] };
    }
 
    const salarieId = await this.resolveSalarieId(utilisateurId);
    const saved: { nom: string; type: string; url: string }[] = [];
 
    for (const file of files) {
      const doc = await this.prisma.document.create({
        data: {
          nom:       file.originalname,
          type:      file.fieldname,   // "diplome" | "cin" | "cv" | "photo" | "autre"
          url:       `/uploads/${utilisateurId}/${file.filename}`,
          salarieId: salarieId,        // ← Salarie.id, pas Utilisateur.id
        },
      });
 
      saved.push({ nom: doc.nom, type: doc.type, url: doc.url });
    }
 
    return { message: 'Fichiers uploadés', files: saved };
  }
 
  // ✅ Lecture depuis la BDD
  async getFiles(utilisateurId: number) {
    const salarieId = await this.resolveSalarieId(utilisateurId);
 
    const docs = await this.prisma.document.findMany({
      where: { salarieId },
      orderBy: { createdAt: 'desc' },
    });
 
    return {
      files: docs.map(d => ({
        nom:  d.nom,
        type: d.type,
        url:  d.url,
      })),
    };
  }
 
  // ✅ Supprimer tous les documents d'un salarié
  async deleteAll(utilisateurId: number) {
    const salarieId = await this.resolveSalarieId(utilisateurId);
    await this.prisma.document.deleteMany({ where: { salarieId } });
    return { message: 'Documents supprimés' };
  }
}
 