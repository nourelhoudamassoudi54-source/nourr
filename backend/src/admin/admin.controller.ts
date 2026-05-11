import { Controller, Get, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
// استيراد النوع مباشرة من بريزما لتفادي أخطاء المجلدات
import { Utilisateur } from '@prisma/client'; 

/**
 * تعريف كلاس AdminRH (Model) 
 * لضمان توافق البيانات بين الداتابيز والباكند
 */
export class AdminRH {
  id: number;
  utilisateurId: number;
  utilisateur?: Utilisateur;
  createdAt: Date;
  updatedAt: Date;
}

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  /**
   * جلب قائمة الموظفين
   * Endpoint: GET /admin/salaries
   */
  @Get('salaries')
  findAll() {
    return this.adminService.getAllSalaries();
  }
}