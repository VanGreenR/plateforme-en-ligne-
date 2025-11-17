export interface Promotion {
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
  produitsConcernes: string[];
  dateDebut: string;
  dateFin: string;
  utilisationsMax?: number;
  utilisationsActuelles: number;
  statut: "active" | "expiree" | "programmee" | "desactivee";
  visibilite: "publique" | "privee";

}
