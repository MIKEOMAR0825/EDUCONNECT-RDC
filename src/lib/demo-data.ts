// Données de démonstration (v1 vitrine). À remplacer par Lovable Cloud.

export const nationalStats = {
  ecoles: 48213,
  eleves: 18742905,
  enseignants: 612480,
  provinces: 26,
  tauxReussite: 68.4,
  tauxPresence: 91.2,
};

export const provinces = [
  { nom: "Kinshasa", ecoles: 6120, eleves: 2841000, reussite: 74.1 },
  { nom: "Kongo-Central", ecoles: 3180, eleves: 1120400, reussite: 70.6 },
  { nom: "Haut-Katanga", ecoles: 3890, eleves: 1489300, reussite: 69.2 },
  { nom: "Nord-Kivu", ecoles: 4210, eleves: 1652800, reussite: 63.8 },
  { nom: "Sud-Kivu", ecoles: 3705, eleves: 1401200, reussite: 66.5 },
  { nom: "Kasaï-Oriental", ecoles: 2980, eleves: 1042900, reussite: 61.3 },
  { nom: "Tshopo", ecoles: 2410, eleves: 812600, reussite: 64.9 },
  { nom: "Ituri", ecoles: 2755, eleves: 968300, reussite: 60.7 },
];

export const inscriptionsParMois = [
  { mois: "Sep", eleves: 3120000, ecoles: 1240 },
  { mois: "Oct", eleves: 4680000, ecoles: 2110 },
  { mois: "Nov", eleves: 8240000, ecoles: 3480 },
  { mois: "Déc", eleves: 11890000, ecoles: 4120 },
  { mois: "Jan", eleves: 14520000, ecoles: 4610 },
  { mois: "Fév", eleves: 16980000, ecoles: 4790 },
  { mois: "Mar", eleves: 18742905, ecoles: 4821 },
];

export const ecolesEnAttente = [
  { code: "EP-KIN-20489", nom: "Complexe Scolaire La Grâce", province: "Kinshasa", type: "Privée", cycle: "Primaire", depot: "12/03/2026" },
  { code: "LY-GOM-11207", nom: "Lycée Notre-Dame de Goma", province: "Nord-Kivu", type: "Conventionnée", cycle: "Secondaire", depot: "11/03/2026" },
  { code: "EP-LUB-30871", nom: "École Primaire Kamalondo", province: "Haut-Katanga", type: "Publique", cycle: "Primaire", depot: "10/03/2026" },
  { code: "IT-MBU-44012", nom: "Institut Technique de Mbuji-Mayi", province: "Kasaï-Oriental", type: "Publique", cycle: "Technique", depot: "09/03/2026" },
];

export const circulaires = [
  { titre: "Calendrier des examens d'État 2026", date: "14/03/2026", portee: "National" },
  { titre: "Nouvelle grille des programmes de sciences", date: "02/03/2026", portee: "Secondaire" },
  { titre: "Encadrement des frais scolaires", date: "21/02/2026", portee: "National" },
];

export const ecoleStats = {
  effectif: 1284,
  enseignants: 62,
  classes: 34,
  tauxPresence: 94.3,
  recettes: 78450,
  impayes: 12310,
};

export const classes = [
  { nom: "1ère A", section: "Éducation de base", titulaire: "Mme Kabeya", eleves: 42, moyenne: 13.4 },
  { nom: "3ème Commerciale", section: "Commerciale & Gestion", titulaire: "M. Ilunga", eleves: 38, moyenne: 12.1 },
  { nom: "4ème Scientifique", section: "Math-Physique", titulaire: "M. Mbala", eleves: 35, moyenne: 14.2 },
  { nom: "5ème Pédagogique", section: "Pédagogie générale", titulaire: "Mme Nsimba", eleves: 31, moyenne: 12.8 },
  { nom: "6ème Scientifique", section: "Bio-Chimie", titulaire: "M. Lokole", eleves: 29, moyenne: 13.9 },
];

export const eleves = [
  { matricule: "RDC-2026-00045879", nom: "Ngalula Mwamba Grâce", classe: "4ème Scientifique", moyenne: 15.8, presence: 97, statut: "Actif" },
  { matricule: "RDC-2026-00045880", nom: "Mukendi Tshibangu Jean", classe: "4ème Scientifique", moyenne: 12.4, presence: 88, statut: "Actif" },
  { matricule: "RDC-2026-00045881", nom: "Nsimba Lelo Espérance", classe: "3ème Commerciale", moyenne: 13.9, presence: 92, statut: "Actif" },
  { matricule: "RDC-2026-00045882", nom: "Ilunga Kasongo Patrick", classe: "6ème Scientifique", moyenne: 10.2, presence: 71, statut: "À risque" },
  { matricule: "RDC-2026-00045883", nom: "Bosange Ekofo Sarah", classe: "1ère A", moyenne: 14.6, presence: 95, statut: "Actif" },
  { matricule: "RDC-2026-00045884", nom: "Lumbala Kayembe David", classe: "5ème Pédagogique", moyenne: 11.7, presence: 84, statut: "Transfert" },
];

export const finances = [
  { mois: "Oct", recettes: 61000, depenses: 48000 },
  { mois: "Nov", recettes: 68500, depenses: 51200 },
  { mois: "Déc", recettes: 59800, depenses: 55400 },
  { mois: "Jan", recettes: 74200, depenses: 52100 },
  { mois: "Fév", recettes: 78450, depenses: 56300 },
];

export const notesEleve = [
  { matiere: "Mathématiques", periode1: 16, periode2: 18, coef: 6 },
  { matiere: "Français", periode1: 14, periode2: 15, coef: 5 },
  { matiere: "Physique", periode1: 15, periode2: 17, coef: 5 },
  { matiere: "Chimie", periode1: 13, periode2: 14, coef: 4 },
  { matiere: "Histoire", periode1: 12, periode2: 13, coef: 2 },
  { matiere: "Anglais", periode1: 15, periode2: 16, coef: 3 },
];

export const progression = [
  { periode: "P1", moyenne: 13.6, classe: 12.4 },
  { periode: "P2", moyenne: 14.9, classe: 12.8 },
  { periode: "P3", moyenne: 15.4, classe: 13.1 },
  { periode: "P4", moyenne: 15.8, classe: 13.0 },
];

export const notifications = [
  { texte: "Votre enfant a obtenu 18/20 en Mathématiques.", temps: "il y a 12 min", ton: "success" as const },
  { texte: "Votre enfant est arrivé à l'école à 07h28.", temps: "il y a 5 h", ton: "info" as const },
  { texte: "Le bulletin du deuxième trimestre est disponible.", temps: "hier", ton: "info" as const },
  { texte: "Solde des frais scolaires : 45 USD restants.", temps: "il y a 2 j", ton: "warning" as const },
];

export const devoirs = [
  { matiere: "Mathématiques", intitule: "Exercices sur les limites", echeance: "18/03", statut: "À rendre" },
  { matiere: "Français", intitule: "Dissertation — le roman africain", echeance: "20/03", statut: "À rendre" },
  { matiere: "Chimie", intitule: "Rapport de laboratoire", echeance: "15/03", statut: "Remis" },
];

export const presenceJour = [
  { nom: "Ngalula Mwamba Grâce", presence: "Présent", comportement: "Excellent", participation: "Active", devoir: "Remis" },
  { nom: "Mukendi Tshibangu Jean", presence: "Retard", comportement: "Correct", participation: "Moyenne", devoir: "Remis" },
  { nom: "Nsimba Lelo Espérance", presence: "Présent", comportement: "Excellent", participation: "Active", devoir: "Non remis" },
  { nom: "Ilunga Kasongo Patrick", presence: "Absent", comportement: "—", participation: "—", devoir: "—" },
];

export const alertesIA = [
  {
    titre: "Risque d'abandon détecté",
    eleve: "Ilunga Kasongo Patrick — 6ème Scientifique",
    detail: "29 % d'absences sur 30 jours et baisse de 3,4 points de moyenne. Contact famille recommandé sous 48 h.",
    niveau: "critique" as const,
  },
  {
    titre: "Baisse en mathématiques",
    eleve: "3ème Commerciale — 11 élèves concernés",
    detail: "Chute moyenne de 2,1 points sur le chapitre des fonctions. Séance de remédiation suggérée.",
    niveau: "attention" as const,
  },
  {
    titre: "Progression remarquable",
    eleve: "Ngalula Mwamba Grâce — 4ème Scientifique",
    detail: "+2,2 points en deux périodes. Éligible au programme d'excellence provincial.",
    niveau: "positif" as const,
  },
];

export const messages = [
  { de: "M. Mbala (Mathématiques)", apercu: "Grâce progresse très bien, je propose un exercice supplémentaire…", temps: "09:42" },
  { de: "Direction — Lycée Royal", apercu: "Réunion des parents le samedi 21 mars à 10h00.", temps: "hier" },
  { de: "Ministère — Province de Kinshasa", apercu: "Nouvelle circulaire sur les examens d'État.", temps: "12/03" },
];

export const emploiDuTemps = [
  { heure: "07:30", lundi: "Mathématiques", mardi: "Français", mercredi: "Physique", jeudi: "Chimie", vendredi: "Anglais" },
  { heure: "09:20", lundi: "Physique", mardi: "Mathématiques", mercredi: "Français", jeudi: "Biologie", vendredi: "Histoire" },
  { heure: "11:10", lundi: "Anglais", mardi: "Histoire", mercredi: "Mathématiques", jeudi: "Français", vendredi: "Éducation civique" },
  { heure: "13:00", lundi: "Informatique", mardi: "Biologie", mercredi: "Sport", jeudi: "Mathématiques", vendredi: "Physique" },
];