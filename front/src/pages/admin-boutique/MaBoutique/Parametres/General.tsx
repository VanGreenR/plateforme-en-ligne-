import React, { useState } from "react";
import { Button } from "../../../../components/common/Button";
import {
  CogIcon,
  PhotoIcon,
  GlobeAltIcon,
  ClockIcon,
  CurrencyDollarIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  LinkIcon,
  ArrowUpTrayIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import { useBoutique } from "../../../../hooks/useBoutiques";
import { Boutique } from "../../../../types/administration/boutique";

interface ConfigurationBoutique {
  // Informations générales
  nom: string;
  description: string;
  descriptionLongue: string;
  logo?: string;

  urlPersonnalisee: string;

  // Contact
  email: string;
  telephone: string;
  whatsapp?: string;
  adressePhysique: string;
  ville: string;
  codePostal: string;

  // Paramètres avancés
  affichageStock: boolean;
  commandesSansStock: boolean;
  validationCommandes: boolean;
  notificationsEmail: boolean;
  notificationsSMS: boolean;
}

export const General: React.FC = () => {
  const { singleBoutique, setSingleBoutique } = useBoutique();
  console.log(singleBoutique);
  // const [configuration, setConfiguration] = useState<ConfigurationBoutique>({
  //   nom: singleBoutique?.nom || "",
  //   description: singleBoutique?.description || "",
  //   descriptionLongue: singleBoutique?.description || "",

  //   urlPersonnalisee: singleBoutique?.slug || "",
  //   email: singleBoutique?.email || "",
  //   telephone: singleBoutique?.telephone || "+261 32 12 345 67",
  //   whatsapp: singleBoutique?.telephone || "+261 32 12 345 67",
  //   adressePhysique: singleBoutique?.adresse || "Antananarivo",
  //   ville: singleBoutique?.adresse || "Antananarivo",
  //   codePostal: singleBoutique?.adresse || "301",

  //   affichageStock: true,
  //   commandesSansStock: false,
  //   validationCommandes: true,
  //   notificationsEmail: true,
  //   notificationsSMS: false,
  // });

  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setSingleBoutique((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Paramètres Généraux
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Configuration générale de votre boutique
          </p>
        </div>
        {isSaved && (
          <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
            <CheckCircleIcon className="h-5 w-5" />
            <span className="text-sm">Paramètres sauvegardés</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informations générales */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <CogIcon className="h-5 w-5 text-blue-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Informations générales
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nom de la boutique *
              </label>
              <input
                type="text"
                value={singleBoutique?.nom}
                onChange={(e) => handleInputChange("nom", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description courte *
              </label>
              <textarea
                value={singleBoutique?.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description longue
              </label>
              <textarea
                value={singleBoutique?.description}
                onChange={(e) =>
                  handleInputChange("descriptionLongue", e.target.value)
                }
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Logo de la boutique
              </label>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <PhotoIcon className="h-8 w-8 text-gray-400" />
                </div>
                <Button variant="outline" size="sm">
                  <ArrowUpTrayIcon className="h-4 w-4 mr-2" />
                  Changer le logo
                </Button>
              </div>
            </div> */}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                URL personnalisée
              </label>
              <div className="flex">
                {/* <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-sm">
                  plateforme.mg/
                </span> */}
                <input
                  type="text"
                  value={singleBoutique?.slug}
                  onChange={(e) =>
                    handleInputChange("urlPersonnalisee", e.target.value)
                  }
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Coordonnées de contact */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <PhoneIcon className="h-5 w-5 text-emerald-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Coordonnées de contact
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email de contact *
              </label>
              <input
                type="email"
                value={singleBoutique?.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  value={singleBoutique?.telephone}
                  onChange={(e) =>
                    handleInputChange("telephone", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  WhatsApp
                </label>
                <input
                  type="tel"
                  value={singleBoutique?.telephone || ""}
                  onChange={(e) =>
                    handleInputChange("whatsapp", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Adresse physique
              </label>
              <input
                type="text"
                value={singleBoutique?.adresse}
                onChange={(e) =>
                  handleInputChange("adressePhysique", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Ville
                </label>
                <input
                  type="text"
                  value={singleBoutique?.adresse}
                  onChange={(e) => handleInputChange("ville", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Code postal
                </label>
                <input
                  type="text"
                  value={"301"}
                  onChange={(e) =>
                    handleInputChange("codePostal", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Horaires d'ouverture */}
        {/* <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <ClockIcon className="h-5 w-5 text-orange-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Horaires d'ouverture
            </h2>
          </div>

          <div className="space-y-3">
            {Object.entries(singleBoutique?.horaires).map(([jour, horaire]) => (
              <div key={jour} className="flex items-center space-x-4">
                <div className="w-24">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                    {jour}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={horaire.ouvert}
                    onChange={(e) => handleHoraireChange(jour, 'ouvert', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Ouvert</span>
                </div>
                {horaire.ouvert && (
                  <input
                    type="text"
                    value={horaire.heures}
                    onChange={(e) => handleHoraireChange(jour, 'heures', e.target.value)}
                    placeholder="08:00-18:00"
                    className="flex-1 px-3 py-1 border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                  />
                )}
              </div>
            ))}
          </div>
        </div> */}
      </div>

      {/* Aperçu de la boutique */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Aperçu de votre boutique
        </h2>
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
              <img
                src={singleBoutique?.image}
                className="h-8 w-8 text-blue-600 dark:text-blue-400"
              />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {singleBoutique?.nom}
            </h3>

            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              {singleBoutique?.description}
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center">
                <MapPinIcon className="h-4 w-4 mr-1" />
                {singleBoutique?.adresse}
              </div>
              <div className="flex items-center">
                <PhoneIcon className="h-4 w-4 mr-1" />
                {singleBoutique?.telephone}
              </div>
            </div>
            <div className="mt-4">
              <Button variant="outline" size="sm">
                Prévisualiser la boutique
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline">Annuler les modifications</Button>
        <Button variant="primary" onClick={handleSave} isLoading={isLoading}>
          Sauvegarder les paramètres
        </Button>
      </div>
    </div>
  );
};
