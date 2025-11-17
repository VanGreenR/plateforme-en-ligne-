export interface Produit {
  id: string;
  nom: string;
  sku: string;
  categorie: string;
  prix: number;
  prixPromo?: number;
  description?: string;
  stock: number;
  stockSeuil: number;
  statut: "brouillon" | "en-ligne" | "rupture" | "archive";
  vues: number;
  commandes: number;
  dateCreation: string;
  derniereModification: string;
  image?: File | null;
  ProduitImages: {
    url: string;
  }[];
  variantes?: {
    nom: string;
    options: string[];
    prix?: number;
    stock?: number;
  }[];
}
export interface Historique {
  id?: string;
  action: string;
  date: string;
  utilisateur: string;
  commentaire?: string;
}
