import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";
import {
  PubliciteBase,
  PubliciteForAdminBoutique,
  PubliciteForAdminPlateforme,
} from "../types/administration/publicite";

interface Props {
  type: "admin-plateforme" | "admin-boutique";
}

export function usePublicite({ type }: Props) {
  const { user } = useAuth();
  const [publicitesAdminBoutique, setPublicitesAdminBoutique] = useState<
    PubliciteForAdminBoutique[]
  >([]);
  const [publicitesAdminPlateforme, setPublicitesAdminPlateforme] = useState<
    PubliciteForAdminPlateforme[]
  >([]);
  const [loading, setLoading] = useState<boolean>(true);
  const isSuperAdmin = type === "admin-plateforme";

  // Charger tous les publicites
  useEffect(() => {
    const fetchPublicites = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(
            `api/publicite/publicites?type=${type}`
          );
          if (isSuperAdmin) setPublicitesAdminPlateforme(response.data);
          else setPublicitesAdminBoutique(response.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchPublicites();
  }, [user]);

  // Créer un publicite
  const createPublicite = async (publiciteData: PubliciteBase) => {
    try {
      const response = await api.post("/api/publicite/create", publiciteData);
      if (isSuperAdmin)
        setPublicitesAdminPlateforme((prev) => [...prev, response.data]);
      // mettre à jour localement
      else setPublicitesAdminBoutique((prev) => [...prev, response.data]); // mettre à jour localement
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Mettre à jour un publicite
  const updatePublicite = async (
    publiciteId: string,
    publiciteData: PubliciteBase
  ) => {
    try {
      const response = await api.put(
        `/api/publicite/update/${publiciteId}`,
        publiciteData
      );
      if (isSuperAdmin)
        setPublicitesAdminPlateforme((prev) =>
          prev.map((p) => (p.id === publiciteId ? response.data : p))
        );
      else
        setPublicitesAdminBoutique((prev) =>
          prev.map((p) => (p.id === publiciteId ? response.data : p))
        );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un publicite
  const deletePublicite = async (publiciteId: string) => {
    try {
      await api.delete(`/api/publicite/delete/${publiciteId}`);

      if (isSuperAdmin)
        setPublicitesAdminPlateforme((prev) =>
          prev.filter((p) => p.id !== publiciteId)
        );
      else
        setPublicitesAdminBoutique((prev) =>
          prev.filter((p) => p.id !== publiciteId)
        );
    } catch (error) {
      console.error(error);
    }
  };

  return {
    publicitesAdminPlateforme,
    publicitesAdminBoutique,
    setPublicitesAdminBoutique,
    setPublicitesAdminPlateforme,
    loading,
    createPublicite,
    updatePublicite,
    deletePublicite,
  };
}
