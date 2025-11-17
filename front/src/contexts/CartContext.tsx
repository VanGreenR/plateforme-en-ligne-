import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import api from "../utils/api";
// import { useClientAuth } from "./ClientAuthContext";
// import api from "../utils/api";

import { loadStripe } from "@stripe/stripe-js";
import { useCommande } from "../hooks/useCommandes";

const key =
  "pk_test_51PK0He04unNuiRnPvDvT74iZne9m2Oz2Ng7wI95phOySRxKOwBUGEu2eflEd5TscgzaXdtwkzcK5InSv41WWaq06009dryfRTE";
// Remplace par ta vraie clé publique
const stripePromise = loadStripe(key);
// types/cart.ts

export interface Produit {
  id: string;
  nom: string;
  image: string;
  sku?: string;
  description?: string;
  categorie?: string;
  prix: number;
  prix_promo?: number;
  stock: number;
  stock_seuil: number;
  statut: "brouillon" | "en-ligne" | "rupture" | "archive";
  vues: number;
  created_at: string;
  updated_at: string;
}

interface CartItem {
  id: string;
  Produit: Produit;
  quantite: number;
  prix: number;
}

interface CartContextType {
  cart_id: string;
  items: CartItem[];
  addToCart: (produit_id: string, quantite?: number) => Promise<any>;
  removeFromCart: (item_id: string) => Promise<void>;
  updateQuantity: (item_id: string, quantite: number) => Promise<void>;
  clearCart: () => Promise<void>;
  getTotalItems: () => number;
  getTotalprix: () => number;
  isInCart: (produit_id: string) => boolean;
  createOrder: ({ livraison, paiement }: any, Produ?: any) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAuth();
  const [cart_id, setCartId] = useState<string>("");
  const [items, setItems] = useState<CartItem[]>([]);
  const { fetchCommandeClient } = useCommande();

  // Charger le panier de l'utilisateur depuis le backend
  useEffect(() => {
    if (!user || user.role.nom != "client") {
      setItems([]);
      setCartId("");
      return;
    }

    const getCartAndItems = async () => {
      try {
        const response = await api.get("/api/cart/get-cart-by-user");
        const data = response.data;
        // console.log("data==========================", data);
        setCartId(data.id);
        setItems(data.CartItems || []);
      } catch (error) {
        console.error("Erreur chargement panier:", error);
      }
    };
    getCartAndItems();
  }, [user]);

  // Ajouter un produit au panier
  const addToCart = async (produit_id: string, quantite: number = 1) => {
    if (!user || !cart_id) return [];

    try {
      const produitRes = await api.get(`/api/produit/${produit_id}`);
      const produit = produitRes.data;

      const res = await api.post("/api/cart-item/create", {
        cart_id,
        produit_id,
        prix: produit.prix,
        quantite,
      });

      let newItems: any[] = [];
      setItems((prev) => {
        const existing = prev.find((i) => i.Produit.id === produit_id);
        if (existing) {
          newItems = prev.map((i) =>
            i.Produit.id === produit_id
              ? { ...i, quantite: i.quantite + quantite }
              : i
          );
          return newItems;
        }
        newItems = [...prev, res.data];
        return newItems;
      });

      return newItems; // Retourne le panier mis à jour
    } catch (error) {
      console.error("Erreur ajout panier:", error);
      throw error;
    }
  };

  // Supprimer un item du panier
  const removeFromCart = async (item_id: string) => {
    try {
      await api.delete(`/api/cart-item/${item_id}`);
      setItems((prev) => prev.filter((item) => item.id !== item_id));
    } catch (error) {
      console.error("Erreur suppression item:", error);
    }
  };

  // Mettre à jour la quantité d’un produit
  const updateQuantity = async (item_id: string, quantite: number) => {
    try {
      console.log("Anatin'ny fandehany ity an");
      const item = items.find((i) => i.id === item_id);
      // console.log(items, item);
      if (!item) return;
      console.log("Anatin'ny fandehany ity apres");

      await api.put(`/api/cart-item/${item_id}`, {
        newquantite: quantite,
        prix: item.prix,
      });

      setItems((prev) =>
        prev.map((i) => (i.id === item_id ? { ...i, quantite } : i))
      );
    } catch (error) {
      console.error("Erreur maj quantité:", error);
    }
  };

  // Vider le panier
  const clearCart = async () => {
    try {
      await api.delete(`/api/cart/clear/${cart_id}`);
      setItems([]);
    } catch (error) {
      console.error("Erreur vider panier:", error);
    }
  };

  const getTotalItems = () => items.reduce((total, i) => total + i.quantite, 0);
  const getTotalprix = () =>
    items.reduce((total, i) => total + i.prix * i.quantite, 0);
  const isInCart = (produit_id: string) =>
    items.some((i) => i.Produit.id === produit_id);

  // 🔹 Créer une commande
  // const createOrder = async ({ livraison, paiement }: any) => {
  //   try {
  //     // Vérification du panier
  //     if (!items || items.length === 0) {
  //       throw new Error("Votre panier est vide");
  //     }

  //     // Préparation du payload conforme à ton backend
  //     const payload = {
  //       produits: items.map((item) => ({
  //         id: item.Produit.id,
  //         quantite: item.quantite,
  //         prixUnitaire: item.Produit.prix,
  //       })),
  //       montantTotal: getTotalprix(),
  //       montantRemise: 0, // tu peux modifier si besoin
  //       fraisLivraison: livraison?.frais || 0,
  //       methodePaiement: paiement?.methode || "especes-livraison",
  //       methodeLivraison: livraison?.methode || "standard",
  //       codePromo: paiement?.codePromo || null,
  //       notesClient: paiement?.notes || "",
  //     };

  //     // ⚙️ Envoi au backend
  //     const res = await api.post("/api/commande/create-commande", payload);

  //     // ✅ En cas de succès
  //     console.log("✅ Commande créée avec succès :", res.data);
  //     clearCart(); // vide le panier
  //     return res.data;
  //   } catch (error: any) {
  //     console.error(
  //       "❌ Erreur lors de la création de la commande :",
  //       error?.response?.data || error.message
  //     );
  //     throw error;
  //   }
  // };

  const createOrder = async ({ livraison, paiement }: any, Produ?: any) => {
    try {
      if (!items || items.length === 0) {
        throw new Error("Votre panier est vide");
      }
      let trueItem = items;

      if (Produ) {
        trueItem = Produ;
      }
      const payload = {
        produits: trueItem.map((item: any) => ({
          id: item.Produit.id,
          nom: item.Produit.nom, // nécessaire pour Stripe
          quantite: item.quantite,
          prixUnitaire: item.Produit.prix,
          sellerStripeAccountId: "acct_1PK0He04unNuiRnP", // pour Stripe Connect
        })),
        montantTotal: getTotalprix(),
        montantRemise: 0,
        fraisLivraison: livraison?.frais || 0,
        methodePaiement: paiement?.methode || "stripe",
        methodeLivraison: livraison?.methode || "standard",
        codePromo: paiement?.codePromo || null,
        notesClient: paiement?.notes || "",
      };

      const res = await api.post("/api/commande/create-commande", payload);
      fetchCommandeClient();
      // Paiement Stripe
      if (res.data.stripeUrl) {
        window.location.href = res.data.stripeUrl; // redirection vers Stripe
      } else {
        // Paiement classique
        console.log("✅ Commande créée :", res.data.commande);
        clearCart();
        return res.data.commande;
      }
    } catch (error: any) {
      console.error(
        "❌ Erreur commande :",
        error?.response?.data || error.message
      );
      throw error;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart_id,
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalprix,
        isInCart,
        createOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
