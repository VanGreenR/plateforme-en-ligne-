import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";
import {
  Boutique,
  BoutiqueCreationForm,
} from "../types/administration/boutique";

export function useBoutique() {
  const { user } = useAuth();
  const [boutiques, setBoutiques] = useState<Boutique[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [singleBoutique, setSingleBoutique] = useState<Partial<Boutique>>();

  // Charger tous les boutiques
  useEffect(() => {
    const fetchBoutiques = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(`api/boutique/get-all-boutiques`);
          setBoutiques(response.data);

          const p = response.data.filter(
            (value: Boutique) => value.owner?.id === user.id
          );
          console.log(p[0]);
          setSingleBoutique(p[0]);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchBoutiques();
  }, [user]);

  // Créer un boutique ainsi que demander partenariat.
  const createBoutique = async (
    boutiqueData: Partial<BoutiqueCreationForm>
  ) => {
    try {
      console.log(boutiqueData)
      const response = await api.post(
        "/api/boutique/create-boutique",
        boutiqueData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setBoutiques((prev) => [...prev, response.data]); // mettre à jour localement
      return response.data;
    } catch (error) {
      console.error(error);

      throw error;
    }
  };

  // Mettre à jour un boutique
  const updateBoutique = async (
    boutiqueId: string,
    { email, password }: { email: string; password: string }
  ) => {
    try {
      const response = await api.put(
        `/api/boutique/update-boutique/${boutiqueId}`,
        { email, password }
      );
      setBoutiques((prev) =>
        prev.map((p) => (p.id === boutiqueId ? response.data : p))
      );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un boutique
  const deleteBoutique = async (boutiqueId: string) => {
    try {
      await api.delete(`/api/boutique/delete/${boutiqueId}`);
      setBoutiques((prev) => prev.filter((p) => p.id !== boutiqueId));
    } catch (error) {
      console.error(error);
    }
  };
  const deactivateBoutique = async (boutiqueId: string) => {
    try {
      const response = await api.put(
        `/api/boutique/deactivate-boutique/${boutiqueId}`
      );
      setBoutiques((prev) =>
        prev.map((p) => (p.id === boutiqueId ? response.data : p))
      );
      return response.data;
    } catch (error) {
      console.log(error);
    }
  };

  return {
    singleBoutique,
    boutiques,
    setSingleBoutique,
    setBoutiques,
    loading,
    deactivateBoutique,
    createBoutique,
    updateBoutique,
    deleteBoutique,
  };
}
