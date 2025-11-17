import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";
import { Historique, Produit } from "../types/administration/produit";

export function useProducts() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Produit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [historiques, setHistoriques] = useState<Historique[]>([]);

  // Charger tous les produits
  useEffect(() => {
    const fetchProducts = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(
            `/api/produit/get-all-produits-for-boutique/${user.id}`
          );
          setProducts(response.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };
    const fetchHistoriques = async () => {
      if (user?.id) {
        setLoading(true);
        try {
          const response = await api.get(
            `/api/produit/get-historique-for-all-produit/${user.id}`
          );
          // console.log(response.data);
          setHistoriques(response.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchProducts();
    fetchHistoriques();
  }, [user]);

  // Créer un produit
  const createProduct = async (productData: Produit) => {
    try {
      const response = await api.post("/api/produit/create", productData);
      setProducts((prev) => [...prev, response.data]); // mettre à jour localement
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Mettre à jour un produit
  const updateProduct = async (productId: string, productData: Produit) => {
    try {
      const response = await api.put(
        `/api/produit/update/${productId}`,
        productData
      );
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? response.data : p))
      );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

  // Supprimer un produit
  const deleteProduct = async (productId: string) => {
    try {
      await api.delete(`/api/produit/delete/${productId}`);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
    } catch (error) {
      console.error(error);
    }
  };

  return {
    products,
    historiques,
    setProducts,
    loading,
    createProduct,
    updateProduct,
    deleteProduct,
  };
}
