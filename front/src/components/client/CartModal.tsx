import React, { useState } from "react";
import { useCart } from "../../contexts/CartContext";
import { Button } from "../common/Button";
import { formatMGA } from "../../utils/formatMoney";
import {
  XMarkIcon,
  ShoppingCartIcon,
  TrashIcon,
  PlusIcon,
  MinusIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import CommandeModal from "../common/CommandeModal";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
  const { items, removeFromCart, updateQuantity, getTotalprix } = useCart();

  const { user } = useAuth();

  const navigate = useNavigate();

  const [showCommandeModal, setShowCommandeModal] = useState(false);
  if (!isOpen) return null;

  const handleCheckout = () => {
    if (!user) {
      alert("Veuillez vous connecter ou vous inscrire pour continuer");
      navigate("/client/login");
      return;
    }
    if (items.length === 0) return;

    setShowCommandeModal(true);
  };

  return (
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
                {items.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {items.length === 0 ? (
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
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                  >
                    <img
                      src={item.Produit.image}
                      alt={item.Produit.nom}
                      className="w-16 h-16 object-cover rounded-lg"
                    />

                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {item.Produit.nom}
                      </h4>

                      <p className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        {formatMGA(item.prix)}
                      </p>
                    </div>

                    {/* Contrôles quantité */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantite - 1)
                        }
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        <MinusIcon className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-gray-900 dark:text-white">
                        {item.quantite}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantite + 1)
                        }
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        <PlusIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-gray-900 dark:text-white">
                        {formatMGA(item.prix * item.quantite)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.id)}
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
                    {formatMGA(getTotalprix())}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Paiement sécurisé en ligne uniquement
                </p>
              </div>

              {/* Actions */}
              <div className="flex space-x-4">
                <Button variant="outline" onClick={onClose} className="flex-1">
                  Continuer mes achats
                </Button>
                <Button
                  variant="primary"
                  onClick={handleCheckout}
                  className="flex-1"
                >
                  <CreditCardIcon className="h-4 w-4 mr-2" />
                  Passer commande
                </Button>
              </div>

              {/* Informations paiement */}
              <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                  {/* Orange Money), Virement bancaire, PayPal */}
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                  {/* Paiements exclusivement en ligne - 10% du montant sera */}
                  {/* automatiquement reversé à la plateforme */}
                </p>
              </div>
            </>
          )}
        </div>
        {showCommandeModal && (
          <CommandeModal
            isOpen={showCommandeModal}
            onClose={() => setShowCommandeModal(!showCommandeModal)}
            produit={items}
          />
        )}
      </div>
    </div>
  );
};
