import React, { useState } from "react";
import { Button } from "./Button";
import CommandeModal from "./CommandeModal";
import { formatMGA } from "../../utils/formatMoney";
import {
  XMarkIcon,
  ShoppingCartIcon,
  TrashIcon,
  PlusIcon,
  MinusIcon,
} from "@heroicons/react/24/outline";

interface ProduitPanier {
  id: string;
  name: string;
  prix: number;
  image: string;
  quantity: number;
  boutique: {
    id: string;
    name: string;
  };
}

interface PanierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PanierModal: React.FC<PanierModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [produitsPanier, setProduitsPanier] = useState<ProduitPanier[]>([
    {
      id: "1",
      name: "Smartphone dernière génération",
      prix: 1500000,
      image:
        "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      quantity: 1,
      boutique: {
        id: "3",
        name: "Tech Plus",
      },
    },
  ]);

  const [showCommandeModal, setShowCommandeModal] = useState(false);
  const [produitCommande, setProduitCommande] = useState<any>(null);

  if (!isOpen) return null;

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setProduitsPanier((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, quantity: newQuantity } : p
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setProduitsPanier((prev) => prev.filter((p) => p.id !== productId));
  };

  const getTotalPanier = () => {
    return produitsPanier.reduce(
      (total, produit) => total + produit.prix * produit.quantity,
      0
    );
  };

  const handleCommander = (produit: ProduitPanier) => {
    setProduitCommande(produit);
    setShowCommandeModal(true);
  };

  const handleCommanderTout = () => {
    if (produitsPanier.length === 1) {
      handleCommander(produitsPanier[0]);
    } else {
      // Pour plusieurs produits, on prend le premier pour la démo
      handleCommander(produitsPanier[0]);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <ShoppingCartIcon className="h-6 w-6 text-blue-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Mon panier
                </h2>
                <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-2 py-1 rounded-full text-sm">
                  {produitsPanier.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            {produitsPanier.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCartIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Votre panier est vide
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Découvrez nos produits et ajoutez-les à votre panier
                </p>
                <Button variant="primary" onClick={onClose}>
                  Continuer mes achats
                </Button>
              </div>
            ) : (
              <>
                {/* Liste des produits */}
                <div className="space-y-4 mb-6">
                  {produitsPanier.map((produit) => (
                    <div
                      key={produit.id}
                      className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                    >
                      <img
                        src={produit.image}
                        alt={produit.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />

                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {produit.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Par {produit.boutique.name}
                        </p>
                        <p className="text-sm font-bold text-blue-600 dark:text-blue-400">
                          {formatMGA(produit.prix)}
                        </p>
                      </div>

                      {/* Contrôles quantité */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            updateQuantity(produit.id, produit.quantity - 1)
                          }
                          className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          <MinusIcon className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-gray-900 dark:text-white">
                          {produit.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(produit.id, produit.quantity + 1)
                          }
                          className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          <PlusIcon className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-gray-900 dark:text-white">
                          {formatMGA(produit.prix * produit.quantity)}
                        </p>
                        <button
                          onClick={() => removeFromCart(produit.id)}
                          className="text-red-500 hover:text-red-700 mt-1"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      Total du panier:
                    </span>
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {formatMGA(getTotalPanier())}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Frais de livraison calculés à l'étape suivante
                  </p>
                </div>

                {/* Actions */}
                <div className="flex space-x-4">
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className="flex-1"
                  >
                    Continuer mes achats
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handleCommanderTout}
                    className="flex-1"
                  >
                    Commander maintenant
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Modal de commande */}
      {showCommandeModal && produitCommande && (
        <CommandeModal
          isOpen={showCommandeModal}
          onClose={() => {
            setShowCommandeModal(false);
            setProduitCommande(null);
          }}
          produit={produitCommande}

          // quantity={produitCommande.quantity || 1}
        />
      )}
    </>
  );
};
