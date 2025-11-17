export interface Role {
  id: number;
  nom: string; // ex: "admin"
}

export interface User {
  id: string; // UUID
  name: string;
  email: string;
  telephone: string;
  password: string;
  firstName: string;
  role_id?: number; // clé étrangère vers Role
  role?: Role; // relation incluse
  adresse: string;
  statut: "actif" | "inactif";
  avatar: string;
  created_at: string; // ou Date si tu veux parser
  updated_at: string; // idem
}
