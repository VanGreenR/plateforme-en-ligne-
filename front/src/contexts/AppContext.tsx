import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Boutique, Produit, AppContextType } from "../types";
// import { mockBoutiques, mockProduits } from "../data/mockData";
import api from "../utils/api";

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [boutiques, setBoutiques] = useState<Boutique[]>([]);
  const [produits, setProduits] = useState<Produit[]>([]);

  const getBoutiques = async () => {
    try {
      const response = await api.get("api/boutique/get-all-public-boutiques");
      setBoutiques(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  function reorderProductsByHistory(products: any[]) {
    const history = JSON.parse(localStorage.getItem("viewed_products") || "[]");
    return [...products].sort((a, b) => {
      const ai = history.indexOf(a.id);
      const bi = history.indexOf(b.id);
      if (ai === -1 && bi === -1) return 0;
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });
  }
  const getProduits = async () => {
    try {
      const response = await api.get("api/produit/get-all-produits");
      const ordered = reorderProductsByHistory(response.data);
      console.log(response.data);
      setProduits(ordered);
    } catch (error) {
      console.log(error);
    }
  };

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulation du chargement des données
    getBoutiques();
    getProduits();
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AppContext.Provider value={{ boutiques, produits, isLoading }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
