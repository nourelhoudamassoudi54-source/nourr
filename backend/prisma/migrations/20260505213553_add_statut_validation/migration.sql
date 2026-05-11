-- AlterTable
ALTER TABLE "Utilisateur" ADD COLUMN     "motifRefus" TEXT,
ADD COLUMN     "statutValidation" TEXT NOT NULL DEFAULT 'en_attente';
