import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
// import { useClientAuth } from "../../contexts/ClientAuthContext";
// import { Button } from '../common/Button';
import { CartModal } from "./CartModal";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { useAuth } from "../../hooks/useAuth";

export const CartButton: React.FC = () => {
  const { getTotalItems } = useCart();
  const { user } = useAuth();
  const [showCartModal, setShowCartModal] = useState(false);
  const navigate = useNavigate();

  const totalItems = getTotalItems();

  const handleCartClick = () => {
    if (!user) {
      alert("Veuillez vous connecter ou vous inscrire pour continuer");
      navigate("/client/login");
      return;
    }
    setShowCartModal(true);
  };

  return (
    <>
      <button
        onClick={handleCartClick}
        className={`p-2 rounded-lg transition-colors relative text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200`}
        title={user ? "Voir le panier" : "Connexion requise pour le panier"}
      >
        <ShoppingCartIcon className="h-6 w-6" />
        {user && totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
            {totalItems}
          </span>
        )}
      </button>

      {/* Modal panier */}
      {user && (
        <CartModal
          isOpen={showCartModal}
          onClose={() => setShowCartModal(false)}
        />
      )}
    </>
  );
};
