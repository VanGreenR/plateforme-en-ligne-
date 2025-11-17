import React, { createContext, useContext, useState, ReactNode } from "react";
import { User, AuthContextType } from "../types";
import api from "../utils/api";
// import { useNavigate } from "react-router-dom";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  // const navigate = useNavigate();

  const get_room = async () => {
    try {
      const response = await api.get("/api/room/id");

      localStorage.setItem("id_room", response.data?.id_room);
    } catch (error) {
      console.log(error);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await api.post("/api/user/login", { email, password });

      if (response.status === 200) {
        const { token, user } = response.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        get_room();
        setUser(user);
        return user;
      }

      return null;
    } catch (error) {
      console.error(error);
      return null;
    }
  };
  const checkIfAdminBoutiqueAlready = (): boolean => {
    if (user) return user.role.nom === "admin-boutique";
    return false;
  };
  const createAccount = async (payload: any): Promise<boolean> => {
    try {
      const response = await api.post("/api/user/create-user", payload);

      if (response.status === 201) {
        console.log("Compte créé :", response.data);
        return true;
      }
      return false;
    } catch (err) {
      console.error("Erreur création compte demo :", err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("id_room");
    // Redirection vers la page d'accueil publique
    // navigate("/");
    window.location.reload();
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        createAccount,
        isAuthenticated,
        checkIfAdminBoutiqueAlready,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export { AuthContext };
