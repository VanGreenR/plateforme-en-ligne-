// Données mock pour les produits et boutiques avec timestamps

export interface MockBoutique {
  id: string;
  name: string;
  description: string;
  image: string;
  categorie: string;
  rating: number;
  isVerified: boolean;
  productsCount: number;
  createdAt: string; // Timestamp pour le tri
}

export interface MockProduit {
  id: string;
  name: string;
  description: string;
  prix: number;
  image: string;
  categorie: string;
  rating: number;
  reviewsCount: number;
  boutique: MockBoutique;
  isNew?: boolean;
  isPopular?: boolean;
}

export const mockBoutiques: MockBoutique[] = [
  {
    id: "1",
    name: "Épicerie Moderne",
    description: "Tous vos produits alimentaires de qualité",
    image:
      "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Alimentation",
    rating: 4.8,
    isVerified: true,
    productsCount: 150,
    createdAt: "2024-12-15T10:00:00Z",
  },
  {
    id: "2",
    name: "Fashion Style",
    description: "Mode et accessoires tendance",
    image:
      "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Mode",
    rating: 4.6,
    isVerified: true,
    productsCount: 200,
    createdAt: "2024-12-18T14:30:00Z",
  },
  {
    id: "3",
    name: "Tech Plus",
    description: "Électronique et high-tech",
    image:
      "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Électronique",
    rating: 4.9,
    isVerified: true,
    productsCount: 89,
    createdAt: "2024-12-20T09:15:00Z",
  },
  {
    id: "4",
    name: "Maison & Jardin",
    description: "Décoration et articles pour la maison",
    image:
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Maison",
    rating: 4.7,
    isVerified: false,
    productsCount: 120,
    createdAt: "2024-12-19T16:45:00Z",
  },
  {
    id: "5",
    name: "Beauté Naturelle",
    description: "Produits de beauté et cosmétiques naturels",
    image:
      "https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Beauté",
    rating: 4.5,
    isVerified: true,
    productsCount: 75,
    createdAt: "2024-12-21T11:20:00Z",
  },
  {
    id: "6",
    name: "Sport & Fitness",
    description: "Équipements sportifs et fitness",
    image:
      "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Sport",
    rating: 4.4,
    isVerified: true,
    productsCount: 95,
    createdAt: "2024-12-17T13:10:00Z",
  },
];

export const mockProduits: MockProduit[] = [
  {
    id: "1",
    name: "Smartphone dernière génération",
    description:
      "Téléphone intelligent avec toutes les fonctionnalités modernes",
    prix: 1500000,
    image:
      "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Électronique",
    rating: 4.8,
    reviewsCount: 45,
    boutique: mockBoutiques[2],
    isNew: true,
    isPopular: true,
  },
  {
    id: "2",
    name: "Robe élégante",
    description: "Robe parfaite pour toutes occasions",
    prix: 85000,
    image:
      "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Mode",
    rating: 4.6,
    reviewsCount: 23,
    boutique: mockBoutiques[1],
    isNew: false,
    isPopular: true,
  },
  {
    id: "3",
    name: "Café premium",
    description: "Café de qualité supérieure pour les connaisseurs",
    prix: 25000,
    image:
      "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Alimentation",
    rating: 4.9,
    reviewsCount: 67,
    boutique: mockBoutiques[0],
    isNew: true,
    isPopular: false,
  },
  {
    id: "4",
    name: "Coussin décoratif",
    description: "Coussin élégant pour décorer votre salon",
    prix: 35000,
    image:
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Maison",
    rating: 4.5,
    reviewsCount: 12,
    boutique: mockBoutiques[3],
    isNew: false,
    isPopular: false,
  },
  {
    id: "5",
    name: "Crème hydratante bio",
    description: "Crème visage naturelle et hydratante",
    prix: 45000,
    image:
      "https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Beauté",
    rating: 4.7,
    reviewsCount: 34,
    boutique: mockBoutiques[4],
    isNew: true,
    isPopular: true,
  },
  {
    id: "6",
    name: "Haltères ajustables",
    description: "Set d'haltères pour musculation à domicile",
    prix: 120000,
    image:
      "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Sport",
    rating: 4.3,
    reviewsCount: 18,
    boutique: mockBoutiques[5],
    isNew: false,
    isPopular: true,
  },
  {
    id: "7",
    name: "T-shirt coton bio",
    description: "T-shirt confortable en coton biologique",
    prix: 35000,
    image:
      "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Mode",
    rating: 4.4,
    reviewsCount: 28,
    boutique: mockBoutiques[1],
    isNew: false,
    isPopular: false,
  },
  {
    id: "8",
    name: "Montre connectée",
    description: "Montre intelligente avec suivi d'activité",
    prix: 250000,
    image:
      "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    categorie: "Électronique",
    rating: 4.6,
    reviewsCount: 52,
    boutique: mockBoutiques[2],
    isNew: true,
    isPopular: true,
  },
];
