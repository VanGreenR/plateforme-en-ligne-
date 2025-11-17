import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";
import { Promotion } from "../types/administration/promotion";

export function usePromotion() {
  const { user } = useAuth();
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Charger tous les promotions
  useEffect(() => {
    const fetchPromotions = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(
            `api/promotion/get-all-promotions-by-user/${user.id}`
          );
          setPromotions(response.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchPromotions();
  }, [user]);

  // Créer un promotion
const createPromotion = async (promotionData: Partial<Promotion>) => {
  try {
    const payload = {
      nom: promotionData.nom,
      type: promotionData.type,
      valeur: promotionData.valeur,
      code: promotionData.codePromo || null,
      date_debut: promotionData.dateDebut,
      date_fin: promotionData.dateFin,
      visibilite: promotionData.visibilite,
      statut: promotionData.statut,
      conditions: {
        produits: promotionData.produitsConcernes || [],
        utilisationsMax: promotionData.utilisationsMax || null,
      }
    };

    const response = await api.post("/api/promotion/create", payload);

    setPromotions(prev => [...prev, response.data]);

    return response.data;
  } catch (error) {
    console.error(error);
  }
};


  // Mettre à jour un promotion
  const updatePromotion = async (
    promotionId: string,
    promotionData: Partial<Promotion>
  ) => {
    try {
      const response = await api.put(
        `/api/promotion/update/${promotionId}`,
        promotionData
      );
      setPromotions((prev) =>
        prev.map((p) => (p.id === promotionId ? response.data : p))
      );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un promotion
  const deletePromotion = async (promotionId: string) => {
    try {
      await api.delete(`/api/promotion/delete/${promotionId}`);
      setPromotions((prev) => prev.filter((p) => p.id !== promotionId));
    } catch (error) {
      console.error(error);
    }
  };

  return {
    promotions,
    setPromotions,
    loading,
    createPromotion,
    updatePromotion,
    deletePromotion,
  };
}
