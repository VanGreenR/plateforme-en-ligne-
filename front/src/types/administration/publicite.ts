// Base = reflète le modèle backend
export interface PubliciteBase {
  id: string;
  titre: string;
  type: "banniere" | "carrousel" | "video" | "texte";
  statutCampagne: "active" | "pausee" | "terminee" | "brouillon";
  statutValidation: "en-attente" | "validee" | "rejetee" | "expiree";
  budget: number;
  depense: number;
  dateDebut: string;
  dateFin: string;
  dateSubmission: string;
  dateValidation?: string;
  dateExpiration?: string;
  contenu?: string;
  motifRejet?: string;
  impressions: number;
  clics: number;
  conversions: number;
  ctr: number;
  cpc: number;
  description?: string;
  ageMin?: number;
  ageMax?: number;
  villes?: string[];
  interets?: string[];
  boutique_id: string;
  boutique?: string;
  proprietaire?: {
    id: string;
    name: string;
    email: string;
  };
}

// Vue pour l’admin plateforme
export type PubliciteForAdminBoutique = Pick<
  PubliciteBase,
  | "contenu"
  | "boutique_id"
  | "id"
  | "titre"
  | "type"
  | "statutCampagne"
  | "budget"
  | "depense"
  | "dateDebut"
  | "dateFin"
  | "impressions"
  | "clics"
  | "conversions"
  | "ctr"
  | "cpc"
  | "description"
  | "ageMin"
  | "ageMax"
  | "villes"
  | "interets"
  | "boutique"
  | "proprietaire"
>;

// Vue pour l’admin boutique
export type PubliciteForAdminPlateforme = Pick<
  PubliciteBase,
  | "id"
  | "titre"
  | "type"
  | "description"
  | "statutValidation"
  | "dateSubmission"
  | "dateValidation"
  | "dateExpiration"
  | "contenu"
  | "motifRejet"
  | "boutique"
>;
