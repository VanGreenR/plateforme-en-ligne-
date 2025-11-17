export interface User {
  id: string;
  name: string;
  email: string;
  telephone?: string;
  role: "admin-plateforme" | "admin-boutique" | "client";
  adresse?: string;
  avatar?: string;
  created_at: string;
  updated_at: string;
}

export interface Boutique {
  id: string;
  nom: string;
  slug?: string;
  image?: string;
  licence?: string;
  description?: string;
  email?: string;
  telephone?: string;
  adresse?: string;
  categorie?: string;
  objectifs?: string;
  experience?: string;
  motivation?: string;
  statut: "actif" | "inactif" | "en-attente";
  // Association avec User (ex: admin de la boutique)
  owner?: User;
  password?: string;

  created_at: string;
  updated_at: string;
}

export interface BoutiqueCreationForm {
  // Étape 1 - Informations personnelles
  nom: string;
  prenom: string;
  email: string;
  telephone: string;

  // Étape 2 - Informations boutique
  nomBoutique: string;
  description: string;
  categorie: string;
  adresse: string;
  telephoneBoutique: string;
  emailBoutique: string;
  siteWeb: string;

  // Étape 3 - Documents
  licenceCommerciale: File | null;
  image: File | null;

  // Étape 4 - Expérience
  experience: string;
  objectifs: string;
  motivation: string;
  fromAdmin?: string;
  password?: string;
  statut?: string;
}
