import { Module } from '@nestjs/common';

// ❗ IMPORT الصحيح من employees folder
import { EmployeesService } from '../employees/employees.service';
import { EmployeesController } from '../employees/salaries.controller';

@Module({
  controllers: [EmployeesController],
  providers: [EmployeesService],
})
export class AdminModule {}