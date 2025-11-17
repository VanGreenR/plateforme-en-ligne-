import { Boutique } from "./index";

export interface Produit {
  id: string;
  name: string;
  description: string;
  prix: number;
  image: string;
  categorie: string;
  rating: number;
  reviewsCount: number;
  boutique: Boutique;
  isNew?: boolean;
  isPopular?: boolean;
  stock: number;
  images: string[];
}

export interface ProductFilter {
  categorie?: string;
  prixMin?: number;
  prixMax?: number;
  rating?: number;
  sortBy?: "prix" | "rating" | "popularity" | "newest";
}
