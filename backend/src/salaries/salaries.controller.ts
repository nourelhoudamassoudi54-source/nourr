import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SalariesService } from './salaries.service';

@Controller('salaries')
export class SalariesController {
  constructor(private readonly salariesService: SalariesService) {}

  // ➕ الدالة الجديدة اللي كانت ناقصة وتعمل في 404
  @Post()
  create(@Body() createSalarieDto: any) {
    console.log('Données reçues du front:', createSalarieDto);
    return this.salariesService.create(createSalarieDto);
  }

  @Get()
  findAll() {
    return this.salariesService.findAll();
  }

  @Get('manager/:managerId')
  findByManager(@Param('managerId') managerId: string) {
    return this.salariesService.findByManager(+managerId);
  }

  @Patch(':id/validate')
  validate(@Param('id') id: string) {
    return this.salariesService.validate(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: any) {
    return this.salariesService.update(+id, updateData);
  }
}