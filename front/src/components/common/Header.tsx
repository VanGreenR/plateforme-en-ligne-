import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
// import { useClientAuth } from "../../contexts/ClientAuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { Button } from "./Button";
import { CartButton } from "../client/CartButton";
import {
  MagnifyingGlassIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";
import { useSettings } from "../../hooks/useSettings";

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  // const { visitor } = useClientAuth();
  const { settings } = useSettings();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    if (user) {
      logout();
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/produits?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">B3</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              {settings?.platformName}
            </span>
          </Link>

          {/* Barre de recherche (desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher des produits..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </form>
          </div>

          {/* Actions (ORDRE DEMANDÉ) */}
          <div className="flex items-center space-x-4">
            {/* 1) Mode sombre/clair */}
            <button
              onClick={toggleDarkMode}
              className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              title="Basculer sombre/clair"
            >
              {isDarkMode ? (
                <SunIcon className="h-5 w-5" />
              ) : (
                <MoonIcon className="h-5 w-5" />
              )}
            </button>

            {/* 2) Panier */}
            {user && <CartButton />}
            {/* 3) Liens de navigation (desktop) */}
            <div className="hidden md:flex items-center space-x-6">
              {/* Accueil */}
              <Link
                to="/"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Accueil
              </Link>

              {/* Produits */}
              <Link
                to="/produits"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Produits
              </Link>

              {/* Boutiques */}
              <Link
                to="/boutiques"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Boutiques
              </Link>

              {user && (
                <Link
                  to="/commandes"
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Commandes
                </Link>
              )}
              {/* Se connecter (quand pas connecté) */}
              {!user && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/client/login")}
                  >
                    Se connecter
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate("/client/signup")}
                  >
                    S'inscrire
                  </Button>
                </>
              )}
            </div>

            {/* 4) Espace utilisateur (si connecté) */}
            {user && (
              <div className="hidden md:flex items-center space-x-3 relative group">
                <div className="flex items-center space-x-2">
                  {user?.avatar ? (
                    <img
                      src={
                        user?.avatar ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          user?.name || "Client"
                        )}&background=3B82F6&color=fff`
                      }
                      alt={user?.name}
                      className="h-8 w-8 rounded-full"
                    />
                  ) : (
                    <div className="h-8 w-8 bg-gray-300 rounded-full flex items-center justify-center">
                      <UserIcon className="h-5 w-5 text-gray-600" />
                    </div>
                  )}
                  <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {user?.name}
                  </span>
                </div>

                {/* Bouton Déconnexion, caché par défaut et visible au hover */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="absolute bg-white right-0 top-full mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <ArrowRightOnRectangleIcon className="h-4 w-4 mr-1" />
                  Déconnexion
                </Button>
              </div>
            )}

            {/* Bouton menu mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
            {/* Recherche */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher des produits..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </form>

            {/* Liens */}
            <div className="space-y-2">
              {/* Accueil */}
              <Link
                to="/"
                className="block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                Accueil
              </Link>

              <Link
                to="/produits"
                className="block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                Produits
              </Link>

              <Link
                to="/boutiques"
                className="block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                Boutiques
              </Link>

              {!user && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/client/login")}
                    className="w-full justify-start"
                  >
                    Se connecter
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate("/client/signup")}
                    className="w-full justify-start"
                  >
                    S'inscrire
                  </Button>
                </>
              )}

              {user && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="w-full justify-start"
                >
                  <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
                  Déconnexion
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
