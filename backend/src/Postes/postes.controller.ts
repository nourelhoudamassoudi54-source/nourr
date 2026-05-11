import { Controller, Get, Post, Body, Delete, Param, Patch } from '@nestjs/common'; // زدنا Patch هنا
import { PostesService } from './postes.service';

@Controller('postes')
export class PostesController {
  constructor(private readonly postesService: PostesService) {}

  @Get()
  findAll() { return this.postesService.findAll(); }

  @Post()
  create(@Body() data: any) { return this.postesService.create(data); }

  // --- زدنا الدالة هذي توّة ---
  @Patch(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.postesService.update(+id, data); 
  }
  // -----------------------

  @Delete(':id')
  remove(@Param('id') id: string) { return this.postesService.remove(+id); }
}