import { Historique } from "./produit";

export interface Commande {
  id: string;
  numeroCommande: string;
  client: {
    name: string;
    prenom: string;
    telephone: string;
    email: string;
    adresse: string;
    ville: string;
    codePostal: string;
  };
  produits_commande: {
    id: string;
    nom: string;
    variante?: string;
    quantite: number;
    prix: number;
    image: string;
    CommandeProduit: {
      quantite: number;
      prixUnitaire: number;
    };
  }[];
  montantTotal: number;
  montantRemise: number;
  fraisLivraison: number;
  statut:
    | "en-attente-paiement"
    | "paiement-recu"
    | "en-preparation"
    | "expedie"
    | "livre"
    | "annule"
    | "rembourse";
  methodePaiement: "mobile-money" | "especes-livraison" | "virement";
  statutPaiement: "en-attente" | "reussi" | "echoue" | "rembourse";
  methodeLivraison: "domicile" | "point-relais" | "retrait-boutique";
  dateCommande: string;
  dateExpedition?: string;
  dateLivraison?: string;
  numeroSuivi?: string;
  codePromo?: string;
  notesClient?: string;
  historiques: Historique[];
}
