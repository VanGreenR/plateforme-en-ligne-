import { useEffect, useState } from "react";
import { Historique } from "../types/administration/produit";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";

export function useHistorique(type?: "commande" | "produit" | "boutique") {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [historiques, setHistoriques] = useState<Historique[]>([]);
  const { user } = useAuth();
  // ✅ Récupérer tous les historiques (option type = commande | produit | boutique)
  const getHistoriques = async (type?: "commande" | "produit" | "boutique") => {
    try {
      setLoading(true);
      if (user?.id) {
        const res = await api.get<Historique[]>(
          `/api/historique/get-historiques-for-users/${user?.id}${
            type ? `?type=${type}` : ""
          }`
        );
        setHistoriques(res.data);
        return res.data;
      } else return [];
    } catch (err: any) {
      setError(err.message);
      console.log(err);
      return [];
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getHistoriques(type);
  }, [user]);

  // ✅ Récupérer un historique par ID
  const getHistoriqueById = async (id: string) => {
    try {
      setLoading(true);
      const res = await api.get<Historique>(`/get-historique/${id}`);
      return res.data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // ✅ Créer un historique
  const createHistorique = async (data: Historique) => {
    try {
      setLoading(true);
      const res = await api.post<Historique>(`/create-historique`, data);
      return res.data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // ✅ Mettre à jour un historique
  const updateHistorique = async (id: string, data: Partial<Historique>) => {
    try {
      setLoading(true);
      const res = await api.post<Historique>(`/update-historique/${id}`, data);
      return res.data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // ✅ Supprimer un historique
  const deleteHistorique = async (id: string) => {
    try {
      setLoading(true);
      const res = await api.post<{ message: string }>(
        `/delete-historique/${id}`
      );
      return res.data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    getHistoriques,
    getHistoriqueById,
    createHistorique,
    updateHistorique,
    deleteHistorique,
    setHistoriques,
    loading,
    error,
    historiques,
  };
}
