import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard'; // thabbet fel path!

@Controller()
export class AppController {
  
  @UseGuards(JwtAuthGuard) // <--- HNA EL REB7! Tawa hadhi ma t'7elech ken b'Token
  @Get('profile')
  getProfile() {
    return { message: "Hadhia data serya ma ychoufha ken Nour!" };
  }
}
