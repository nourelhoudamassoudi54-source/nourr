import { Controller, Get, Post, Patch, Body, Param, ParseIntPipe, Put } from '@nestjs/common';
import { ParcoursService } from './parcours.service';

@Controller('parcours')
export class ParcoursController {
  constructor(private readonly parcoursService: ParcoursService) {}

  // 🔹 GET all
  @Get()
  findAll() {
    return this.parcoursService.findAll();
  }

  // 🔹 CREATE
  @Post()
  create(@Body() body: any) {
    return this.parcoursService.createParcours(body); // مهم ✅
  }

  // 🔹 UPDATE statut
  @Patch(':id/statut')
  updateStatut(
    @Param('id', ParseIntPipe) id: number,
    @Body('statut') statut: string
  ) {
    return this.parcoursService.updateStatut(id, statut);
  }

  // 🔹 VALIDATE
  @Put(':id/valider')
  valider(@Param('id', ParseIntPipe) id: number) {
    return this.parcoursService.validateParcours(id);
  }
}