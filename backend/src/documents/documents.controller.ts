import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  UploadedFiles,
  UseInterceptors,
  ParseIntPipe,
} from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import * as fs from 'fs';
import { DocumentsService } from './documents.service';
 
@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}
 
  // ─── POST /documents/upload/:userId ──────────────────────────────
  @Post('upload/:userId')
  @UseInterceptors(
    AnyFilesInterceptor({
      storage: diskStorage({
        destination: (req, file, cb) => {
          const userId = req.params.userId;
          const dir = `./uploads/${userId}`;
          if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
          cb(null, dir);
        },
        filename: (req, file, cb) => {
          const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
          // nom du fichier = fieldname-timestamp.ext  →  diplome-1234567890.pdf
          cb(null, file.fieldname + '-' + unique + extname(file.originalname));
        },
      }),
      limits: { fileSize: 10 * 1024 * 1024 }, // 10 Mo max
    }),
  )
  async uploadFiles(
    @Param('userId', ParseIntPipe) userId: number,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    // ✅ Multer a déjà sauvegardé sur le disque — on sauvegarde maintenant en BDD
    return this.documentsService.saveFiles(userId, files);
  }
 
  // ─── GET /documents/:userId ───────────────────────────────────────
  // Retourne { files: [{nom, type, url}] } — format attendu par AdminValidation
  @Get(':userId')
  async getFiles(@Param('userId', ParseIntPipe) userId: number) {
    return this.documentsService.getFiles(userId);
  }
 
  // ─── DELETE /documents/:userId (optionnel) ────────────────────────
  @Delete(':userId')
  async deleteAll(@Param('userId', ParseIntPipe) userId: number) {
    return this.documentsService.deleteAll(userId);
  }
}
 