import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";
export interface SupportMessage {
  id: string;
  message: string;
  boutique_id?: string;
  sender_id?: string;
  created_at: string;
}
export function useSupport() {
  const { user } = useAuth();

  const [supportMessages, setsupportMessages] = useState<SupportMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Charger tous les supportMessages du support
  useEffect(() => {
    const fetchSupport = async () => {
      if (!user) return;

      setLoading(true);
      try {
        const response = await api.get("api/supportmessage/get-by-boutique");
        console.log(response.data);
        setsupportMessages(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchSupport();
  }, [user]);

  // Charger les supportMessages du support par boutique
  const fetchByBoutique = async () => {
    try {
      const response = await api.get("api/supportmessage/get-by-boutique");
      setsupportMessages(response.data);
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Créer un message support
  const createSupport = async (message: string) => {
    try {
      const payload = {
        message,
        sender_id: user?.id,
      };

      const response = await api.post(
        "api/support/create-support-message",
        payload
      );

      setsupportMessages((prev) => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  // Mettre à jour un support
  const updateSupport = async (
    id: string,
    payload: Partial<SupportMessage>
  ) => {
    try {
      const response = await api.post(
        `api/support/update-support-message/${id}`,
        payload
      );

      setsupportMessages((prev) =>
        prev.map((msg) => (msg.id === id ? response.data : msg))
      );

      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un support
  const deleteSupport = async (id: string) => {
    try {
      await api.post(`api/support/delete-support-message/${id}`);

      setsupportMessages((prev) => prev.filter((msg) => msg.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return {
    supportMessages,
    loading,
    fetchByBoutique,
    createSupport,
    updateSupport,
    deleteSupport,
  };
}
