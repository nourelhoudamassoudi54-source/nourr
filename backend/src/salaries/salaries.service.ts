import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SalariesService {
  constructor(private prisma: PrismaService) {}

  // 1. Create - مصلحة حسب غلطة الـ telephone
  async create(data: any) {
    return this.prisma.salarie.create({
      data: {
        utilisateur: {
          create: {
            prenom: data.prenom,
            nom: data.nom,
            email: data.email,
            motDePasse: data.motDePasse || '123456',
            role: 'SALARIE',
            // إذا التليفون تابع الـ User حطيه هنا:
            // telephone: data.telephone 
          }
        },
        // إذا الـ Prisma عطاتك Error على telephone، نحيها من هنا
        // أو ثبتي في الـ schema.prisma شنوة اسم الحقل بالظبط
        poste: { connect: { id: Number(data.postId) } },
        manager: { connect: { id: Number(data.managerId) } },
        adminRH: { connect: { id: Number(data.adminRHId) } },
      },
      include: { utilisateur: true, poste: true }
    });
  }

  // 2. FindAll
  async findAll() {
    return this.prisma.salarie.findMany({
      include: { utilisateur: true, poste: true }
    });
  }

  // 3. findByManager - (كانت ناقصة وتعمل Error)
  async findByManager(managerId: number) {
    return this.prisma.salarie.findMany({
      where: { managerId },
      include: { utilisateur: true, poste: true }
    });
  }

  // 4. validate - (كانت ناقصة وتعمل Error)
  async validate(id: number) {
    // هنا مثلاً نغيرو الـ progression لـ 100
    return this.prisma.salarie.update({
      where: { id },
      data: { progression: 100 }
    });
  }

  // 5. update - (كانت ناقصة وتعمل Error)
  async update(id: number, updateData: any) {
    return this.prisma.salarie.update({
      where: { id },
      data: {
        // تحديث البيانات الأساسية فقط
        telephone: updateData.telephone,
        // إذا تحبي تبدلي الـ poste
        ...(updateData.postId && { poste: { connect: { id: Number(updateData.postId) } } })
      },
      include: { utilisateur: true, poste: true }
    });
  }
}