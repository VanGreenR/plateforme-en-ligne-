import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../contexts/AppContext";
import { useCart } from "../../contexts/CartContext";
// import { useClientAuth } from "../../contexts/ClientAuthContext";
import { Button } from "../common/Button";
import { formatMGA } from "../../utils/formatMoney";
import {
  ArrowRightIcon,
  ShoppingCartIcon,
  HeartIcon,
  EyeIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { useAuth } from "../../hooks/useAuth";

// Mots-clés populaires simulés
const POPULAR_KEYWORDS = [
  "smartphone",
  "robe",
  "café",
  "électronique",
  "mode",
  "alimentation",
  "maison",
  "beauté",
];

export const SuggestedProducts: React.FC = () => {
  const { produits } = useApp();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [suggestedProducts, setSuggestedProducts] = useState<any[]>([]);
  const [currentKeyword, setCurrentKeyword] = useState("");

  // Simulation d'API de suggestions
  useEffect(() => {
    const generateSuggestions = () => {
      // Sélectionner un mot-clé aléatoire
      const randomKeyword =
        POPULAR_KEYWORDS[Math.floor(Math.random() * POPULAR_KEYWORDS.length)];
      setCurrentKeyword(randomKeyword);

      // Filtrer les produits selon le mot-clé
      const filtered = produits.filter(
        (produit) =>
          produit.nom.toLowerCase().includes(randomKeyword) ||
          produit.description.toLowerCase().includes(randomKeyword) ||
          produit.categorie.toLowerCase().includes(randomKeyword)
      );

      // Si pas assez de résultats, prendre des produits populaires
      if (filtered.length < 4) {
        const popularProducts = produits.filter((p) => p.isPopular).slice(0, 4);
        setSuggestedProducts(popularProducts);
        setCurrentKeyword("populaires");
      } else {
        setSuggestedProducts(filtered.slice(0, 4));
      }
    };

    generateSuggestions();

    // Régénérer les suggestions toutes les 30 secondes
    const interval = setInterval(generateSuggestions, 30000);
    return () => clearInterval(interval);
  }, [produits]);

  const handleAddToCart = (product: any) => {
    if (!user) {
      alert("Veuillez vous connecter ou vous inscrire pour continuer");
      window.location.href = "/client/login";
      return;
    }

    const success = addToCart(product);
    if (success) {
      alert(`"${product.name}" ajouté au panier !`);
    }
  };

  const handleAddToWishlist = (product: any) => {
    if (!user) {
      alert("Veuillez vous connecter ou vous inscrire pour continuer");
      window.location.href = "/client/login";
      return;
    }

    alert(`"${product.name}" ajouté à vos favoris !`);
  };

  if (suggestedProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <SparklesIcon className="h-6 w-6 text-purple-500" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Suggestions pour vous
            </h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Basé sur les recherches populaires :{" "}
            <span className="font-semibold text-purple-600 dark:text-purple-400">
              "{currentKeyword}"
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {suggestedProducts.map((produit) => (
            <div
              key={produit.id}
              className="bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-shadow group"
            >
              <div className="relative">
                <img
                  src={produit.image}
                  alt={produit.nom}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 bg-purple-500 text-white px-2 py-1 text-xs font-semibold rounded">
                  Suggéré
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleAddToWishlist(produit)}
                      className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
                      title="Ajouter aux favoris"
                    >
                      <HeartIcon className="h-5 w-5" />
                    </button>
                    <Link to={`/produit/${produit.id}`}>
                      <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <EyeIcon className="h-5 w-5" />
                      </button>
                    </Link>
                    <button
                      onClick={() => handleAddToCart(produit)}
                      className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
                      title={user ? "Ajouter au panier" : "Connexion requise"}
                    >
                      <ShoppingCartIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {produit.nom}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                  {produit.description}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-bold text-purple-600 dark:text-purple-400">
                    {formatMGA(produit.prix)}
                  </span>
                  <Link to={`/produit/${produit.id}`}>
                    <Button variant="outline" size="sm">
                      Voir détails
                    </Button>
                  </Link>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleAddToCart(produit)}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Ajouter au panier
                </Button>

                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Par {produit.boutique.nom}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/produits">
            <Button
              variant="outline"
              size="lg"
              className="border-purple-600 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20"
            >
              Voir plus de suggestions
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
