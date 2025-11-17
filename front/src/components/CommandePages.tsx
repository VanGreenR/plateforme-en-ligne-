import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";

interface Produit {
  id: string;
  nom: string;
  image: string;
  CommandeProduit: {
    quantite: number;
    prixUnitaire: number;
  };
}

interface Commande {
  id: string;
  numeroCommande: string;
  montantTotal: number;
  statut: string;
  methodePaiement: string;
  statutPaiement: string;
  produits_commande: Produit[];
}

export const ClientCommandes: React.FC = () => {
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchCommandes = async () => {
    try {
      const res = await api.get(`api/commande/get-commandes-client`);
      console.log("res.commande fetched lol==================>", res.data);
      setCommandes(res.data);
    } catch (error) {
      console.error("Erreur lors du chargement des commandes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayer = async (commandeId: string) => {
    try {
      const res = await api.post(`/create-stripe-sessions`, { commandeId });
      console.log(res.data);
      if (res.data.sessions[0].url) {
        window.location.href = res.data.sessions[0].url;
      }
    } catch (error) {
      console.error("Erreur de paiement:", error);
    }
  };

  useEffect(() => {
    fetchCommandes();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">Chargement des commandes...</p>
      </div>
    );
  }

  if (commandes.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">
          Vous n’avez encore passé aucune commande.
        </p>
      </div>
    );
  }
  if (!user) {
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 dark:bg-gray-900">
      <h2 className="text-2xl font-bold mb-6 dark:text-gray-300">
        Mes commandes
      </h2>

      <div className="space-y-6 dark:text-gray-300">
        {commandes.map((commande) => (
          <div
            key={commande.id}
            className="bg-white rounded-2xl shadow-sm border dark:bg-gray-800 border-gray-200 p-6 hover:shadow-md transition"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-lg">
                Commande n° {commande.numeroCommande}
              </h3>
              <span
                className={`text-sm px-3 py-1 rounded-full ${
                  commande.statut === "en-attente-paiement"
                    ? "bg-yellow-100 text-yellow-700"
                    : commande.statut === "paiement-recu"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {commande.statut.split("-").join(" ")}{" "}
              </span>
            </div>

            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Montant total :{" "}
              <span className="font-semibold">
                {commande.montantTotal.toLocaleString()} Ar
              </span>
            </p>

            {/* Liste des produits */}
            <div className="space-y-3">
              {commande.produits_commande?.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-4 border-b pb-3"
                >
                  <img
                    src={p.image}
                    alt={p.nom}
                    className="w-16 h-16 dark:text-gray-300 rounded-lg object-cover border"
                  />
                  <div>
                    <p className="font-medium">{p.nom}</p>
                    <p className="text-sm text-gray-500">
                      Qté: {p.CommandeProduit.quantite} •{" "}
                      {p.CommandeProduit.prixUnitaire} Ar
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bouton de paiement */}
            <div className="flex flex-row gap-2">
              {commande.statut === "en-attente-paiement" && (
                <button
                  onClick={() => handlePayer(commande.id)}
                  className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-xl font-medium hover:bg-blue-700 transition"
                >
                  Payer maintenant
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
