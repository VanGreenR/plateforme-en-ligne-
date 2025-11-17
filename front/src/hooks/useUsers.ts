import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";
import { User } from "../types/administration/user";

export function useUsers() {
  const { user } = useAuth();
  const [utilisateurs, setUtilisateurs] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [vendeurs, setvendeurs] = useState<User[]>([]);
  useEffect(() => {
    const fetchUsers = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(`/api/user/get-all-users`);
          setUtilisateurs(response.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };
    const fetchVendeurs = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(`/api/user/get-all-vendeur`);
          setvendeurs(response.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchUsers();
    fetchVendeurs();
  }, [user]);

  // Créer un user
  const createUser = async (userData: Partial<User>) => {
    try {
      const response = await api.post("/api/user/create-user", userData);
      setUtilisateurs((prev) => [...prev, response.data]); // mettre à jour localement
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Mettre à jour un user
  const updateUser = async (userData: Partial<User>, userId: string) => {
    try {
      const response = await api.post(
        `/api/user/update-user/${userId}`,
        userData
      );
      setUtilisateurs((prev) =>
        prev.map((p) => (p.id === userId ? response.data : p))
      );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un user
  const deleteUser = async (userId: string) => {
    try {
      await api.post(`/api/user/delete-user/${userId}`);
      setUtilisateurs((prev) => prev.filter((p) => p.id !== userId));
    } catch (error) {
      console.error(error);
    }
  };

  return {
    utilisateurs,
    vendeurs,

    setUtilisateurs,
    loading,
    createUser,
    updateUser,
    deleteUser,
  };
}
