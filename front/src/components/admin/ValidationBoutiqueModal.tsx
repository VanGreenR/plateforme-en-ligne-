import React, { useState } from "react";
import { Button } from "../common/Button";
import {
  XMarkIcon,
  CheckCircleIcon,
  EnvelopeIcon,
  BuildingStorefrontIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import { Boutique } from "../../types/administration/boutique";

interface ValidationBoutiqueModalProps {
  isOpen: boolean;
  onClose: () => void;
  boutique: Boutique;
  onValidate: (
    boutiqueId: string,
    { email, password }: { email: string; password: string }
  ) => void;
}

export const ValidationBoutiqueModal: React.FC<
  ValidationBoutiqueModalProps
> = ({ isOpen, onClose, boutique, onValidate }) => {
  const [credentials, setCredentials] = useState({
    email: boutique.owner?.email || "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleInputChange = (field: string, value: string) => {
    setCredentials((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const generatePassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    console.log("validating");
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Simulation de création de compte et envoi d'email
      // await new Promise((resolve) => setTimeout(resolve, 2000));

      await onValidate(boutique.id, {
        email: credentials.email,
        password: generatePassword(),
      });

      alert(
        `✅ VALIDATION BOUTIQUE RÉUSSIE\n\n🏪 Boutique: ${boutique.nom}\n👤 Responsable: ${boutique.owner?.name}\n📧 Compte créé: ${credentials.email}\n📨 Email envoyé à: ${boutique.email}\n🔗 Accès immédiat à l'espace Admin Boutique\n📊 Statut changé en "Actif"`
      );

      onClose();
    } catch (error) {
      alert(
        "❌ ERREUR DE VALIDATION\n\n🚫 Impossible de valider la boutique\n🔄 Veuillez réessayer\n📧 Support technique notifié\n📞 Contactez l'équipe technique si le problème persiste"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <CheckCircleIcon className="h-6 w-6 text-green-500" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Valider la boutique
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Informations de la boutique */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-3 mb-3">
              <BuildingStorefrontIcon className="h-6 w-6 text-blue-500" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {boutique.nom}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {boutique.categorie}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Responsable:
                </span>
                <span className="ml-2 text-gray-900 dark:text-white">
                  {boutique.owner?.name}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Email:</span>
                <span className="ml-2 text-gray-900 dark:text-white">
                  {boutique.email}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Téléphone:
                </span>
                <span className="ml-2 text-gray-900 dark:text-white">
                  {boutique.telephone}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">
                  Inscription:
                </span>
                <span className="ml-2 text-gray-900 dark:text-white">
                  {new Date(boutique.created_at).toLocaleDateString("fr-FR")}
                </span>
              </div>
            </div>

            <div className="mt-3">
              <span className="text-gray-500 dark:text-gray-400">
                Description:
              </span>
              <p className="text-gray-900 dark:text-white mt-1">
                {boutique.description}
              </p>
            </div>
          </div>

          {/* Formulaire de création de compte */}
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <ExclamationTriangleIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-800 dark:text-blue-200">
                    Création du compte partenaire
                  </h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    Un compte Admin Boutique sera créé avec les identifiants
                    ci-dessous. Les informations de connexion seront envoyées à
                    l'email personnel du responsable.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email de connexion *
              </label>
              <div className="relative">
                <EnvelopeIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="email"
                  value={credentials.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="admin@boutique.mg"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            {/* <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Mot de passe par défaut *
              </label>
              <div className="flex space-x-2">
                <div className="relative flex-1">
                  <KeyIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={credentials.password}
                    onChange={(e) =>
                      handleInputChange("password", e.target.value)
                    }
                    placeholder="Mot de passe sécurisé"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={generatePassword}
                  className="whitespace-nowrap"
                >
                  Générer
                </Button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.password}
                </p>
              )}
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Le partenaire devra changer ce mot de passe lors de sa première
                connexion
              </p>
            </div> */}
          </div>

          {/* Actions automatiques */}
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mt-6">
            <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">
              Actions automatiques après validation
            </h4>
            <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
              <li>✓ Création du compte Admin Boutique</li>
              <li>✓ Changement du statut en "Actif"</li>
              <li>✓ Envoi d'email de bienvenue avec identifiants</li>
              <li>✓ Accès immédiat à l'espace boutique</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-4 mt-6">
            <Button variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
              isLoading={isSubmitting}
            >
              Valider la boutique
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
