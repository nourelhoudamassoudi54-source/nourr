import { Controller, Get, Patch, Param, Body, Query } from '@nestjs/common';
import { ValidationsService } from './validations.service';

@Controller('validations')
export class ValidationsController {
  constructor(private readonly validationsService: ValidationsService) {}

  @Get()
  findAll(@Query('statut') statut: string) {
    return this.validationsService.findByStatut(statut || 'en_attente');
  }

  @Patch(':id/valider')
  valider(@Param('id') id: string, @Body() body: { role: string }) {
    return this.validationsService.valider(+id, body.role);
  }

  @Patch(':id/refuser')
  refuser(@Param('id') id: string, @Body() body: { motif: string }) {
    return this.validationsService.refuser(+id, body.motif);
  }
}