import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'; 
import { CreateManagerDto } from './dto/create-manager.dto';
import { UpdateManagerDto } from './dto/update-manager.dto';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class ManagersService {
  constructor(
    private prisma: PrismaService,
    private readonly mailerService: MailerService
  ) {}

  async create(createManagerDto: CreateManagerDto) {
    // 1. إنشاء المستخدم في جدول Utilisateur
    const user = await this.prisma.utilisateur.create({
      data: {
        nom: createManagerDto.nom!,
        prenom: createManagerDto.prenom!,
        email: createManagerDto.email!,
        motDePasse: createManagerDto.motDePasse || '123456',
        role: 'MANAGER',
        actif: true,
      },
    });

    // 2. إرسال إيميل الترحيب
    try {
      await this.mailerService.sendMail({
        to: user.email,
        subject: 'Bienvenue sur OnboardRH',
        html: `
          <div style="font-family: Arial; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="color: #4f46e5;">Bienvenue ${user.prenom} !</h2>
            <p>Votre compte manager a été créé. Voici vos identifiants :</p>
            <p><b>Email:</b> ${user.email}</p>
            <p><b>Mot de passe:</b> ${user.motDePasse}</p>
            <br>
            <a href="http://localhost:8080/login" style="background: #4f46e5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Se connecter</a>
          </div>
        `,
      });
      console.log('✅ Email envoyé à:', user.email);
    } catch (error) {
      console.error('❌ Erreur Mailer:', error.message);
    }

    // 3. إنشاء السجل في جدول Manager
    return this.prisma.manager.create({
      data: {
        utilisateurId: user.id,
        equipe: createManagerDto.equipe,
      },
    });
  }

  async findAll() {
    return this.prisma.manager.findMany({
      include: { utilisateur: true },
    });
  }

  async findOne(id: number) {
    const manager = await this.prisma.manager.findUnique({
      where: { id },
      include: { utilisateur: true },
    });
    if (!manager) throw new NotFoundException('Manager introuvable');
    return manager;
  }

  async update(id: number, updateManagerDto: UpdateManagerDto) {
    return this.prisma.manager.update({
      where: { id },
      data: { equipe: updateManagerDto.equipe },
    });
  }

  async remove(id: number) {
    // لوجي على المانجر لآخذ utilisateurId قبل حذفه
    const manager = await this.prisma.manager.findUnique({
      where: { id },
      select: { utilisateurId: true }
    });

    if (!manager) throw new NotFoundException('Manager introuvable');

    // الترتيب الصحيح للحذف من قاعدة البيانات (Manager ثم Utilisateur)
    await this.prisma.manager.delete({ where: { id } });

    return this.prisma.utilisateur.delete({
      where: { id: manager.utilisateurId },
    });
  }
}