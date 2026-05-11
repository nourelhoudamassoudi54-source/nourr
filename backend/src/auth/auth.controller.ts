// On ajoute Patch ici dans les imports
import { Controller, Post, Body, Patch } from '@nestjs/common'; 
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() body: { email: string; motDePasse: string }) {
    return this.authService.login(body.email, body.motDePasse);
  }

  @Post('register')
  async register(
    @Body()
    body: {
      nom: string;
      prenom?: string;
      email: string;
      motDePasse: string;
      role?: string;
    },
  ) {
    return this.authService.register(body);
  }

  @Patch('complete-profil')
  async completeProfil(@Body() body: {
    userId: number;
    prenom: string;
    nom: string;
    telephone?: string;
    posteId?: number;
  }) {
    return this.authService.completeProfil(body);
  }
}