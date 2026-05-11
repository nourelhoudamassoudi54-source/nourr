export interface Salarie {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  poste: string;
  departement: string;
  dateDebut: string;
  actif: boolean;
  progression: number;
  avatar?: string;
  parcours?: Parcours;
}

export interface Poste {
  id: string;
  titre: string;
  description: string;
  departement: string;
}

export interface Tache {
  id: string;
  titre: string;
  description: string;
  statut: "A_FAIRE" | "EN_COURS" | "TERMINEE";
  ordre: number;
  dateEcheance: string;
  termine: boolean;
  parcoursId: string;
  commentaires: Commentaire[];
}

export interface Parcours {
  id: string;
  intitule: string;
  description: string;
  progression: number;
  statut: "EN_COURS" | "TERMINE" | "EN_ATTENTE" | "VALIDE";
  dateDebut: string;
  dateFin: string;
  salarieId: string;
  taches: Tache[];
  commentaires: Commentaire[];
}

export interface Commentaire {
  id: string;
  contenu: string;
  dateCreation: string;
  auteur: string;
}

export interface DocumentRH {
  id: string;
  nom: string;
  type: string;
  taille: string;
  dateDepot: string;
  salarieId: string;
}

export const postes: Poste[] = [
  { id: "1", titre: "Développeur Frontend", description: "React, TypeScript, TailwindCSS", departement: "Tech" },
  { id: "2", titre: "Designer UX/UI", description: "Figma, design system", departement: "Design" },
  { id: "3", titre: "Chef de Projet", description: "Gestion de projets agiles", departement: "Management" },
  { id: "4", titre: "Data Analyst", description: "SQL, Python, Power BI", departement: "Data" },
  { id: "5", titre: "Responsable Marketing", description: "SEO, campagnes digitales", departement: "Marketing" },
];

export const taches: Tache[] = [
  // Parcours p1 - Onboarding Développeur (33%)
  { id: "t1", titre: "Signer le contrat de travail", description: "Lire et signer le contrat", statut: "TERMINEE", ordre: 1, dateEcheance: "2024-01-10", termine: true, parcoursId: "p1", commentaires: [] },
  { id: "t2", titre: "Configurer le poste de travail", description: "Installer les outils nécessaires", statut: "TERMINEE", ordre: 2, dateEcheance: "2024-01-12", termine: true, parcoursId: "p1", commentaires: [] },
  { id: "t3", titre: "Formation sécurité informatique", description: "Compléter le module de sécurité", statut: "EN_COURS", ordre: 3, dateEcheance: "2024-01-15", termine: false, parcoursId: "p1", commentaires: [{ id: "c1", contenu: "Module 1 terminé", dateCreation: "2024-01-13", auteur: "Lucas Bernard" }] },
  { id: "t4", titre: "Présentation de l'équipe", description: "Rencontrer les membres de l'équipe", statut: "A_FAIRE", ordre: 4, dateEcheance: "2024-01-18", termine: false, parcoursId: "p1", commentaires: [] },
  { id: "t5", titre: "Formation outils internes", description: "Apprendre les outils de l'entreprise", statut: "A_FAIRE", ordre: 5, dateEcheance: "2024-01-22", termine: false, parcoursId: "p1", commentaires: [] },
  { id: "t6", titre: "Premier projet d'intégration", description: "Réaliser un mini-projet", statut: "A_FAIRE", ordre: 6, dateEcheance: "2024-02-01", termine: false, parcoursId: "p1", commentaires: [] },

  // Parcours p2 - Onboarding Design (75%)
  { id: "t7", titre: "Signature contrat", description: "Lire et signer le contrat", statut: "TERMINEE", ordre: 1, dateEcheance: "2024-01-06", termine: true, parcoursId: "p2", commentaires: [] },
  { id: "t8", titre: "Installation Figma & outils", description: "Configurer les outils design", statut: "TERMINEE", ordre: 2, dateEcheance: "2024-01-08", termine: true, parcoursId: "p2", commentaires: [] },
  { id: "t9", titre: "Découverte du design system", description: "Étudier le design system existant", statut: "TERMINEE", ordre: 3, dateEcheance: "2024-01-12", termine: true, parcoursId: "p2", commentaires: [] },
  { id: "t10", titre: "Premier projet design", description: "Réaliser une maquette", statut: "EN_COURS", ordre: 4, dateEcheance: "2024-01-25", termine: false, parcoursId: "p2", commentaires: [] },

  // Parcours p3 - Onboarding Management (100%)
  { id: "t11", titre: "Intégration équipe", description: "Rencontrer toute l'équipe", statut: "TERMINEE", ordre: 1, dateEcheance: "2023-12-05", termine: true, parcoursId: "p3", commentaires: [] },
  { id: "t12", titre: "Formation leadership", description: "Module de management", statut: "TERMINEE", ordre: 2, dateEcheance: "2023-12-15", termine: true, parcoursId: "p3", commentaires: [] },
  { id: "t13", titre: "Prise en charge équipe", description: "Gérer l'équipe de manière autonome", statut: "TERMINEE", ordre: 3, dateEcheance: "2023-12-25", termine: true, parcoursId: "p3", commentaires: [] },
  { id: "t14", titre: "Bilan d'intégration", description: "Réunion de clôture avec RH", statut: "TERMINEE", ordre: 4, dateEcheance: "2024-01-01", termine: true, parcoursId: "p3", commentaires: [] },
];

export const parcours: Parcours[] = [
  { id: "p1", intitule: "Onboarding Développeur", description: "Parcours d'intégration pour les développeurs", progression: 33, statut: "EN_COURS", dateDebut: "2024-01-08", dateFin: "2024-02-08", salarieId: "s1", taches: taches.filter(t => t.parcoursId === "p1"), commentaires: [] },
  { id: "p2", intitule: "Onboarding Design", description: "Parcours d'intégration pour les designers", progression: 75, statut: "EN_COURS", dateDebut: "2024-01-05", dateFin: "2024-02-05", salarieId: "s2", taches: taches.filter(t => t.parcoursId === "p2"), commentaires: [] },
  { id: "p3", intitule: "Onboarding Management", description: "Parcours d'intégration managers", progression: 100, statut: "VALIDE", dateDebut: "2023-12-01", dateFin: "2024-01-01", salarieId: "s3", taches: taches.filter(t => t.parcoursId === "p3"), commentaires: [] },
];

export const salaries: Salarie[] = [
  { id: "s1", nom: "Bernard", prenom: "Lucas", email: "lucas.b@company.fr", telephone: "06 12 34 56 78", poste: "Développeur Frontend", departement: "Tech", dateDebut: "2024-01-08", actif: true, progression: 33, parcours: parcours[0] },
  { id: "s2", nom: "Petit", prenom: "Sophie", email: "sophie.p@company.fr", telephone: "06 23 45 67 89", poste: "Designer UX/UI", departement: "Design", dateDebut: "2024-01-05", actif: true, progression: 75 },
  { id: "s3", nom: "Leroy", prenom: "Thomas", email: "thomas.l@company.fr", telephone: "06 34 56 78 90", poste: "Chef de Projet", departement: "Management", dateDebut: "2023-12-01", actif: true, progression: 100 },
  { id: "s4", nom: "Moreau", prenom: "Emma", email: "emma.m@company.fr", telephone: "06 45 67 89 01", poste: "Data Analyst", departement: "Data", dateDebut: "2024-01-15", actif: true, progression: 10 },
  { id: "s5", nom: "Garcia", prenom: "Antoine", email: "antoine.g@company.fr", telephone: "06 56 78 90 12", poste: "Responsable Marketing", departement: "Marketing", dateDebut: "2024-02-01", actif: false, progression: 0 },
];

export interface Manager {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  poste: string;
  departement: string;
  dateDebut: string;
  actif: boolean;
  nbSalaries: number;
}

export const managers: Manager[] = [
  { id: "m1", nom: "Dupont", prenom: "Marie", email: "marie.d@company.fr", telephone: "06 11 22 33 44", poste: "Tech Lead", departement: "Tech", dateDebut: "2023-06-01", actif: true, nbSalaries: 5 },
  { id: "m2", nom: "Martin", prenom: "Pierre", email: "pierre.m@company.fr", telephone: "06 22 33 44 55", poste: "Design Lead", departement: "Design", dateDebut: "2023-03-15", actif: true, nbSalaries: 3 },
  { id: "m3", nom: "Durand", prenom: "Claire", email: "claire.d@company.fr", telephone: "06 33 44 55 66", poste: "Chef de Projet Senior", departement: "Management", dateDebut: "2022-11-01", actif: true, nbSalaries: 4 },
  { id: "m4", nom: "Lefebvre", prenom: "Julien", email: "julien.l@company.fr", telephone: "06 44 55 66 77", poste: "Data Lead", departement: "Data", dateDebut: "2023-09-01", actif: true, nbSalaries: 2 },
  { id: "m5", nom: "Roux", prenom: "Nathalie", email: "nathalie.r@company.fr", telephone: "06 55 66 77 88", poste: "Responsable Marketing", departement: "Marketing", dateDebut: "2024-01-10", actif: false, nbSalaries: 0 },
];

export const documents: DocumentRH[] = [
  { id: "d1", nom: "Contrat_CDI_Bernard.pdf", type: "PDF", taille: "245 Ko", dateDepot: "2024-01-08", salarieId: "s1" },
  { id: "d2", nom: "RIB_Bernard.pdf", type: "PDF", taille: "120 Ko", dateDepot: "2024-01-08", salarieId: "s1" },
  { id: "d3", nom: "CNI_Bernard.jpg", type: "Image", taille: "1.2 Mo", dateDepot: "2024-01-09", salarieId: "s1" },
  { id: "d4", nom: "Attestation_SS.pdf", type: "PDF", taille: "340 Ko", dateDepot: "2024-01-10", salarieId: "s1" },
];

export const kpiData = {
  totalSalaries: 42,
  onboardingEnCours: 8,
  onboardingTermines: 31,
  tauxCompletion: 78,
  tachesEnRetard: 5,
  tachesTerminees: 156,
  tauxAvancement: 65,
  parcoursValides: 31,
  parcoursEnCours: 8,
  parcoursEnAttente: 3,
};

export const chartData = {
  monthly: [
    { mois: "Jan", onboardings: 5, termines: 3 },
    { mois: "Fév", onboardings: 8, termines: 6 },
    { mois: "Mar", onboardings: 4, termines: 4 },
    { mois: "Avr", onboardings: 7, termines: 5 },
    { mois: "Mai", onboardings: 6, termines: 6 },
    { mois: "Jun", onboardings: 9, termines: 7 },
  ],
  byDepartement: [
    { departement: "Tech", count: 15 },
    { departement: "Design", count: 8 },
    { departement: "Marketing", count: 7 },
    { departement: "Data", count: 6 },
    { departement: "Management", count: 6 },
  ],
};