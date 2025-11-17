import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";

interface Notification {
  id: string;
  id_user: string;
  contenu: string;
  from: "client" | "admin-boutique" | "admin-plateforme";
  createdAt?: string;
  user_notification?: {
    id: string;
    email: string;
    avatar: string;
  };
}

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // 🔁 Charger les notifications de l’utilisateur
  useEffect(() => {
    const fetchNotifications = async () => {
      if (!user?.id) return;
      setLoading(true);
      try {
        const response = await api.get(`/api/notification/user/${user.id}`);
        console.log(response.data);
        setNotifications(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des notifications :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [user]);

  // ➕ Créer une notification
  const createNotification = async (contenu: string) => {
    try {
      const data = {
        id_user: user?.id,
        contenu,
        from: user?.role.nom || "client",
      };
      const response = await api.post("/api/notification/", data);
      setNotifications((prev) => [...prev, response.data.notification]);
      return response.data.notification;
    } catch (error) {
      console.error("Erreur lors de la création :", error);
      throw error;
    }
  };

  // ✏️ Mettre à jour une notification
  const updateNotification = async (id: string, contenu: string) => {
    try {
      const response = await api.put(`/api/notification/update/${id}`, {
        contenu,
      });
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? response.data : n))
      );
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  };

  // ❌ Supprimer une notification
  const deleteNotification = async (id: string) => {
    try {
      await api.delete(`/api/notification/delete/${id}`);
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  };

  return {
    notifications,
    loading,
    createNotification,
    updateNotification,
    deleteNotification,
  };
}
