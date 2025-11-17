import React from "react";
import { Link } from "react-router-dom";
import { useSettings } from "../../hooks/useSettings";

export const Footer: React.FC = () => {
  const { settings } = useSettings();
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">B3</span>
              </div>
              <span className="text-xl font-bold">
                {settings?.platformName}
              </span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              La plateforme e-commerce malgache qui connecte les boutiques
              locales avec les clients. Découvrez des produits authentiques et
              soutenez les entreprises locales.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/wbs.heriniaina"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <span className="sr-only">Facebook</span>
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/produits"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Tous les produits
                </Link>
              </li>
              <li>
                <Link
                  to="/partenariat"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Devenir partenaire
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Support client
                </a>
              </li>
            </ul>
          </div>

          {/* Informations légales */}
          {/* <div>
            <h3 className="text-lg font-semibold mb-4">Informations légales</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Conditions d'utilisation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Politique de confidentialité
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Politique de retour
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Mentions légales
                </a>
              </li>
            </ul>
          </div> */}
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">{settings?.footerText}</p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">
                Monnaie : {settings?.defaultCurrency}
              </span>
              <div className="flex items-center space-x-2">
                <img
                  src="https://flagcdn.com/24x18/mg.png"
                  alt="Madagascar"
                  className="w-6 h-4"
                />
                <span className="text-gray-400 text-sm">Madagascar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
