import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";
import { Commande } from "../types/administration/commande";

export function useCommande() {
  const { user } = useAuth();
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [commandeClient, setcommandeClient] = useState<Commande[]>([]);
  const fetchCommandeClient = async () => {
    try {
      const res = await api.get(`api/commande/get-commandes-client`);
      console.log("res.commande fetched lol==================>", res.data);
      setcommandeClient(res.data);
    } catch (error) {
      console.error("Erreur lors du chargement des commandes:", error);
    } finally {
      setLoading(false);
    }
  };
  // Charger tous les commandes
  useEffect(() => {
    const fetchCommandes = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(
            `api/commande/get-all-commandes-for-boutique-admin/${user.id}`
          );
          // console.log(response.data[0].produits_commande);
          setCommandes(response.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchCommandeClient();
    fetchCommandes();
  }, [user]);

  // Créer un commande
  const createCommande = async (commandeData: Commande) => {
    try {
      const response = await api.post("/api/commande/create", commandeData);
      setCommandes((prev) => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Mettre à jour un commande
  const updateCommande = async (commandeId: string, commandeData: Commande) => {
    try {
      const response = await api.put(
        `/api/commande/update/${commandeId}`,
        commandeData
      );
      setCommandes((prev) =>
        prev.map((p) => (p.id === commandeId ? response.data : p))
      );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un commande
  const deleteCommande = async (commandeId: string) => {
    try {
      await api.delete(`/api/commande/delete/${commandeId}`);
      setCommandes((prev) => prev.filter((p) => p.id !== commandeId));
    } catch (error) {
      console.error(error);
    }
  };

  return {
    commandes,
    setCommandes,
    loading,
    createCommande,
    updateCommande,
    deleteCommande,
    commandeClient,
    setcommandeClient,
    fetchCommandeClient,
  };
}
