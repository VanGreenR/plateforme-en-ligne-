import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../contexts/AppContext";
import { Button } from "../common/Button";
import {
  ArrowRightIcon,
  BuildingStorefrontIcon,
} from "@heroicons/react/24/outline";

export const FeaturedAds: React.FC = () => {
  const { boutiques, produits } = useApp();

  const featuredBoutiques = boutiques
    .sort((a, b) => new Date(b.id).getTime() - new Date(a.id).getTime()) // Tri par ID (simulation de createdAt)
    .slice(0, 4);

  // Récupérer des produits de ces boutiques
  const featuredProducts = featuredBoutiques
    .map((boutique) => {
      const boutiqueProducts = produits.filter(
        (p) => p.boutique.id === boutique.id
      );
      return boutiqueProducts[0]; // Premier produit de chaque boutique
    })
    .filter(Boolean);

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-blue-900/20 dark:to-emerald-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Boutiques en vedette
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Découvrez les dernières boutiques qui ont rejoint notre plateforme
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredProducts.map((produit) => (
            <div
              key={produit.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative">
                <img
                  src={produit.image}
                  alt={produit.nom}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* {
                  <div className="absolute top-2 left-2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-3 py-1 text-xs font-semibold rounded-full">
                    Nouveau partenaire
                  </div>
                } */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Link to={`/boutique/${produit.boutique.id}`}>
                    <Button variant="primary" size="sm">
                      Visiter la boutique
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <BuildingStorefrontIcon className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {produit.boutique.nom}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {produit.nom}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                  {produit.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                    {new Intl.NumberFormat("mg-MG", {
                      style: "currency",
                      currency: "MGA",
                    }).format(produit.prix)}
                  </span>
                  <Link to={`/produit/${produit.id}`}>
                    <Button variant="outline" size="sm">
                      Voir détails
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/produits">
            <Button
              variant="primary"
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 transform transition-transform active:scale-95"
            >
              Voir tous les produits
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
