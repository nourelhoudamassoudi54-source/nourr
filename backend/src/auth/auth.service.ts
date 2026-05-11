import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.prisma.utilisateur.findUnique({
      where: { email },
    });

    if (!user) return null;
    if (!user.actif) return null;

    let isValid = false;
    if (user.motDePasse === pass) {
      isValid = true;
    } else {
      try {
        if (user.motDePasse) {
          isValid = await bcrypt.compare(pass, user.motDePasse);
        }
      } catch (e) {
        isValid = false;
      }
    }

    if (!isValid) return null;

    const { motDePasse, ...result } = user;
    return result;
  }

  async login(email: string, motDePasse: string) {
    const user = await this.validateUser(email, motDePasse);
    if (!user) throw new UnauthorizedException('Email ou mot de passe incorrect');

    let adminRHId: number | null = null;
    let managerId: number | null = null;
    let salarieId: number | null = null;

    if (user.role === 'ADMIN_RH') {
      const adminRH = await this.prisma.adminRH.findUnique({
        where: { utilisateurId: user.id },
      });
      adminRHId = adminRH?.id ?? null;
    }

    if (user.role === 'MANAGER') {
      const manager = await this.prisma.manager.findUnique({
        where: { utilisateurId: user.id },
      });
      managerId = manager?.id ?? null;
    }

    if (user.role === 'SALARIE') {
      const salarie = await this.prisma.salarie.findUnique({
        where: { utilisateurId: user.id },
      });
      salarieId = salarie?.id ?? null;
    }

    const payload = {
      email: user.email,
      sub: user.id,
      role: user.role,
      adminRHId,
      managerId,
      salarieId,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        adminRHId,
        managerId,
        salarieId,
      },
    };
  }

  async register(data: {
    nom: string;
    prenom?: string;
    email: string;
    motDePasse: string;
    role?: string;
  }) {
    const hashedPassword = await bcrypt.hash(data.motDePasse, 10);
    const role = (data.role as any) || 'SALARIE';

    const user = await this.prisma.utilisateur.create({
      data: {
        nom: data.nom,
        prenom: data.prenom,
        email: data.email,
        motDePasse: hashedPassword,
        role,
        actif: true,
        ...(role === 'ADMIN_RH' && { adminRH: { create: {} } }),
        ...(role === 'MANAGER' && { manager: { create: {} } }),
      },
      include: {
        adminRH: true,
        manager: true,
      },
    });

    const { motDePasse, ...result } = user;
    return result;
  }
  async completeProfil(data: {
  userId: number;
  prenom: string;
  nom: string;
  telephone?: string;
  posteId?: number;
}) {
  await this.prisma.utilisateur.update({
    where: { id: data.userId },
    data: {
      prenom: data.prenom,
      nom: data.nom,
      telephone: data.telephone,
      statutValidation: 'en_attente',
    }
  });

  // Update poste إذا موجود
  if (data.posteId) {
    await this.prisma.salarie.updateMany({
      where: { utilisateurId: data.userId },
      data: { posteId: data.posteId }
    });
  }

  return { message: 'Profil envoyé pour validation' };
}
}