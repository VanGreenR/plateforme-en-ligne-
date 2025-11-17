import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";

interface Avis {
  id: string;
  id_user: string;
  contenu: string;
  id_boutique: string;
  etoiles: number;
  user_avis_boutique?: {
    email: string;
    avatar: string;
  };
}

export function useAvisBoutique({
  idBoutique,
}: {
  idBoutique: string | undefined;
}) {
  const { user } = useAuth();
  const [avisBoutique, setAvisBoutique] = useState<Avis[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [moyenne_etoiles, setmoyenne_etoiles] = useState(0);

  // Charger tous les avis
  useEffect(() => {
    const fetchAvis = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(`api/avis-boutique/${idBoutique}`);
          console.log(response.data);
          setAvisBoutique(response.data.avis);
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
  const createAvisBoutique = async (contenu: string, etoiles: number) => {
    try {
      const creationAvis = {
        id_user: user?.id,
        id_boutique: idBoutique,
        contenu: contenu,
        etoiles: etoiles,
      };
      const response = await api.post("/api/avis-boutique/", creationAvis);
      setAvisBoutique((prev) => [...prev, response.data.avis]); // mettre à jour localement
      setmoyenne_etoiles(response.data.moyenne_etoiles);
      return response.data;
    } catch (error) {
      console.error(error);

      throw error;
    }
  };

  // Mettre à jour un avis
  const updateAvisBoutique = async (avisId: string, avisData: Avis) => {
    try {
      const response = await api.put(
        `/api/avis-boutique/update/${avisId}`,
        avisData
      );
      setAvisBoutique((prev) =>
        prev.map((p) => (p.id === avisId ? response.data : p))
      );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un avis
  const deleteAvisBoutique = async (avisId: string) => {
    try {
      await api.delete(`/api/avis-boutique/delete/${avisId}`);
      setAvisBoutique((prev) => prev.filter((p) => p.id !== avisId));
    } catch (error) {
      console.error(error);
    }
  };

  return {
    avisBoutique,
    moyenne_etoiles,
    setAvisBoutique,
    loading,
    createAvisBoutique,
    updateAvisBoutique,
    deleteAvisBoutique,
  };
}
