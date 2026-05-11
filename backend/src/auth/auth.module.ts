import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from '../prisma/prisma.module';
import { PassportModule } from '@nestjs/passport'; // <-- Zid hadhi
import { JwtStrategy } from './jwt.strategy'; // <-- Zid hadhi

@Module({
  imports: [
    PrismaModule,
    PassportModule, // <-- Zid hadhi
    JwtModule.register({
      global: true,
      secret: 'nour_secret_key_123',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy], // <-- Zid JwtStrategy hna
})
export class AuthModule {}