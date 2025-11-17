interface Role {
  id: number;
  nom: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  firstName: string;
  role_id: string;
  role: Role;
  avatar?: string;
  telephone: string;
  adresse: string;
  numCin: string;
  dateNaissance: string;
}

export interface Boutique {
  id: string;
  nom: string;
  description: string;
  image: string;
  categorie: string;
  rating: number;
  isVerified: boolean;
  productsCount: number;
}

export interface Produit {
  id: string;
  nom: string;
  description: string;
  prix: number;
  image: string;
  categorie: string;
  rating: number;
  reviewsCount: number;
  boutique: Boutique;
  isNew?: boolean;
  isPopular?: boolean;
  Promotions? : {
      id: string;
      nom: string;
      type:
        | "pourcentage"
        | "fixe"
        | "2pour1"
        | "livraison-gratuite"
        | "code-promo"
        | "groupe";
      valeur: number;
      codePromo?: string;
      dateDebut: string;
      dateFin: string;
      statut: "active" | "expiree" | "programmee" | "desactivee";
      visibilite: "publique" | "privee";
    }     [];
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
  createAccount: (data: any) => Promise<boolean>;
  isAuthenticated: boolean;
  checkIfAdminBoutiqueAlready: () => boolean;
}

export interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export interface AppContextType {
  boutiques: Boutique[];
  produits: Produit[];
  isLoading: boolean;
}
