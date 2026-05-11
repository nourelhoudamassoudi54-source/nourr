import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ParcoursService } from './parcours.service';

@Controller('parcours')
export class ParcoursController {
  constructor(private readonly parcoursService: ParcoursService) {}

  @Post()
  async create(@Body() body: any) {
    return this.parcoursService.createParcours(body);
  }

  @Get('salarie/:id')
  async findBySalarie(@Param('id', ParseIntPipe) id: number) {
    return this.parcoursService.getParcoursBySalarie(id);
  }
}