import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";
import { Role } from "../types/administration/role";

export function useRoles() {
  const { user } = useAuth();
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Charger tous les roles
  useEffect(() => {
    const fetchRoles = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/api/role`);
        setRoles(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, [user]);

  // Créer un role
  const createRole = async (roleData: Role) => {
    try {
      const response = await api.post("/api/role", roleData);
      setRoles((prev) => [...prev, response.data]); // mettre à jour localement
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Mettre à jour un role
  const updateRole = async (roleId: string, roleData: Role) => {
    try {
      const response = await api.put(`/api/role/${roleId}`, roleData);
      setRoles((prev) =>
        prev.map((p) => (p.id === roleId ? response.data : p))
      );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un role
  const deleteRole = async (roleId: string) => {
    try {
      await api.delete(`/api/role/${roleId}`);
      setRoles((prev) => prev.filter((p) => p.id !== roleId));
    } catch (error) {
      console.error(error);
    }
  };

  return {
    roles,
    setRoles,
    loading,
    createRole,
    updateRole,
    deleteRole,
  };
}
