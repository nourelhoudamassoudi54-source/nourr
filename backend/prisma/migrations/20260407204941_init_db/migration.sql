-- CreateEnum
CREATE TYPE "RoleType" AS ENUM ('ADMIN_RH', 'MANAGER', 'SALARIE');

-- CreateEnum
CREATE TYPE "StatutTache" AS ENUM ('A_FAIRE', 'EN_COURS', 'TERMINE');

-- CreateEnum
CREATE TYPE "StatutParcours" AS ENUM ('EN_COURS', 'COMPLETE', 'EN_RETARD');

-- CreateTable
CREATE TABLE "Utilisateur" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "telephone" TEXT,
    "motDePasse" TEXT,
    "role" "RoleType" NOT NULL,
    "lienActivation" TEXT,
    "actif" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Utilisateur_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdminRH" (
    "id" SERIAL NOT NULL,
    "utilisateurId" INTEGER NOT NULL,

    CONSTRAINT "AdminRH_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Manager" (
    "id" SERIAL NOT NULL,
    "equipe" TEXT,
    "utilisateurId" INTEGER NOT NULL,

    CONSTRAINT "Manager_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Salarie" (
    "id" SERIAL NOT NULL,
    "profilComplet" BOOLEAN NOT NULL DEFAULT false,
    "progression" INTEGER NOT NULL DEFAULT 0,
    "dateLimiteActivation" TIMESTAMP(3),
    "utilisateurId" INTEGER NOT NULL,
    "posteId" INTEGER,
    "managerId" INTEGER,
    "adminRHId" INTEGER NOT NULL,

    CONSTRAINT "Salarie_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Poste" (
    "id" SERIAL NOT NULL,
    "titre" TEXT NOT NULL,
    "description" TEXT,
    "departement" TEXT,

    CONSTRAINT "Poste_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Parcours" (
    "id" SERIAL NOT NULL,
    "intitule" TEXT NOT NULL,
    "progression" INTEGER NOT NULL DEFAULT 0,
    "statut" "StatutParcours" NOT NULL DEFAULT 'EN_COURS',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "salarieId" INTEGER NOT NULL,
    "adminRHId" INTEGER NOT NULL,

    CONSTRAINT "Parcours_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tache" (
    "id" SERIAL NOT NULL,
    "titre" TEXT NOT NULL,
    "description" TEXT,
    "statut" "StatutTache" NOT NULL DEFAULT 'A_FAIRE',
    "commentaire" TEXT,
    "termine" BOOLEAN NOT NULL DEFAULT false,
    "dateLimite" TIMESTAMP(3),
    "parcoursId" INTEGER NOT NULL,

    CONSTRAINT "Tache_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Document" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "salarieId" INTEGER NOT NULL,

    CONSTRAINT "Document_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" SERIAL NOT NULL,
    "type" TEXT NOT NULL,
    "contenu" TEXT NOT NULL,
    "lienActivation" TEXT,
    "dateLimite" TIMESTAMP(3),
    "lu" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "salarieId" INTEGER NOT NULL,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IndicateurPerformance" (
    "id" SERIAL NOT NULL,
    "tauxAvancement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "nbTachesTerminees" INTEGER NOT NULL DEFAULT 0,
    "nbTachesEnRetard" INTEGER NOT NULL DEFAULT 0,
    "tauxCompletionParcours" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "salarieId" INTEGER NOT NULL,

    CONSTRAINT "IndicateurPerformance_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Utilisateur_email_key" ON "Utilisateur"("email");

-- CreateIndex
CREATE UNIQUE INDEX "AdminRH_utilisateurId_key" ON "AdminRH"("utilisateurId");

-- CreateIndex
CREATE UNIQUE INDEX "Manager_utilisateurId_key" ON "Manager"("utilisateurId");

-- CreateIndex
CREATE UNIQUE INDEX "Salarie_utilisateurId_key" ON "Salarie"("utilisateurId");

-- CreateIndex
CREATE UNIQUE INDEX "Parcours_salarieId_key" ON "Parcours"("salarieId");

-- CreateIndex
CREATE UNIQUE INDEX "IndicateurPerformance_salarieId_key" ON "IndicateurPerformance"("salarieId");

-- AddForeignKey
ALTER TABLE "AdminRH" ADD CONSTRAINT "AdminRH_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Manager" ADD CONSTRAINT "Manager_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Salarie" ADD CONSTRAINT "Salarie_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Salarie" ADD CONSTRAINT "Salarie_posteId_fkey" FOREIGN KEY ("posteId") REFERENCES "Poste"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Salarie" ADD CONSTRAINT "Salarie_managerId_fkey" FOREIGN KEY ("managerId") REFERENCES "Manager"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Salarie" ADD CONSTRAINT "Salarie_adminRHId_fkey" FOREIGN KEY ("adminRHId") REFERENCES "AdminRH"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Parcours" ADD CONSTRAINT "Parcours_salarieId_fkey" FOREIGN KEY ("salarieId") REFERENCES "Salarie"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Parcours" ADD CONSTRAINT "Parcours_adminRHId_fkey" FOREIGN KEY ("adminRHId") REFERENCES "AdminRH"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tache" ADD CONSTRAINT "Tache_parcoursId_fkey" FOREIGN KEY ("parcoursId") REFERENCES "Parcours"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_salarieId_fkey" FOREIGN KEY ("salarieId") REFERENCES "Salarie"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_salarieId_fkey" FOREIGN KEY ("salarieId") REFERENCES "Salarie"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IndicateurPerformance" ADD CONSTRAINT "IndicateurPerformance_salarieId_fkey" FOREIGN KEY ("salarieId") REFERENCES "Salarie"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
