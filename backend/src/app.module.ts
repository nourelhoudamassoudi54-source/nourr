import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployeesModule } from './employees/employees.module';
import { PostesModule } from './Postes/postes.module';
import { ParcoursModule } from './parcour/parcours.module';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { ManagersModule } from './managers/managers.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { SalariesModule } from './salaries/salaries.module';
import { ValidationsModule } from './validations/validations.module';
import { DocumentsModule } from './documents/documents.module'; // ✅
import { ServeStaticModule } from '@nestjs/serve-static'; // ✅
import { join } from 'path'; // ✅
import { EmployeesModule } from './employees/employees.module';

@Module({
  imports: [
    AuthModule,
    EmployeesModule,
    PostesModule,
    ParcoursModule,
    ManagersModule,
    SalariesModule,
    ValidationsModule,
    DocumentsModule, // ✅
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }), // ✅
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: 'nourelhoudamassoudi24@gmail.com',
          pass: 'dnaiamhvghqijlqb',
        },
      },
      defaults: {
        from: '"OnboardRH Admin" <nourelhoudamassoudi24@gmail.com>',
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}