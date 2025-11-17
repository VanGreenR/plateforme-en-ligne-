import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";

interface Avis {
  id: string;

  id_user: string;
  contenu: string;
  id_produit: string;
  etoiles: number;
  user_avis?: {
    email: string;
    avatar: string;
  };
}

export function useAvis({ idProduit }: { idProduit: string | undefined }) {
  const { user } = useAuth();
  const [avis, setAvis] = useState<Avis[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [moyenne_etoiles, setmoyenne_etoiles] = useState(0);

  // Charger tous les avis
  useEffect(() => {
    const fetchAvis = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(`api/avis/${idProduit}`);
          console.log(response.data);
          setAvis(response.data.avis);
          setmoyenne_etoiles(response.data.moyenne_etoiles);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchAvis();
  }, [user]);

  // Créer un avis.
  const createAvis = async (contenu: string, etoiles: number) => {
    try {
      const creationAvis = {
        id_user: user?.id,
        id_produit: idProduit,
        contenu: contenu,
        etoiles: etoiles,
      };
      const response = await api.post("/api/avis/", creationAvis);
      setAvis((prev) => [...prev, response.data.avis]); // mettre à jour localement
      setmoyenne_etoiles(response.data.moyenne_etoiles);
      return response.data;
    } catch (error) {
      console.error(error);

      throw error;
    }
  };

  // Mettre à jour un avis
  const updateAvis = async (avisId: string, avisData: Avis) => {
    try {
      const response = await api.put(`/api/avis/update/${avisId}`, avisData);
      setAvis((prev) => prev.map((p) => (p.id === avisId ? response.data : p)));
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un avis
  const deleteAvis = async (avisId: string) => {
    try {
      await api.delete(`/api/avis/delete/${avisId}`);
      setAvis((prev) => prev.filter((p) => p.id !== avisId));
    } catch (error) {
      console.error(error);
    }
  };

  return {
    avis,
    moyenne_etoiles,
    setAvis,
    loading,
    createAvis,
    updateAvis,
    deleteAvis,
  };
}
