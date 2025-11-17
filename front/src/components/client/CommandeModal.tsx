import React, { useState } from "react";
import { Button } from "../common/Button";
import { formatMGA } from "../../utils/formatMoney";
import {
  XMarkIcon,
  UserIcon,
  MapPinIcon,
  CreditCardIcon,
  DocumentCheckIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  PhoneIcon,
  IdentificationIcon,
  EnvelopeIcon,
  HomeIcon,
  MapIcon,
} from "@heroicons/react/24/outline";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../contexts/CartContext";

interface CommandeModalProps {
  isOpen: boolean;
  onClose: () => void;
  produit: {
    id: string;
    nom: string;
    prix: number;
    image: string;
    boutique: {
      id: string;
      nom: string;
    };
  };
  quantity: number;
}

interface FormData {
  // Étape 1 - Informations personnelles
  nom: string;
  prenom: string;
  cin: string;
  email: string;
  telephone: string;
  dateNaissance: Date;

  // Étape 2 - Adresse de livraison
  adresse: string;
  ville: string;
  codePostal: string;
  complementAdresse: string;
  pointRepere: string;

  // Étape 3 - Paiement
  methodePaiement: "stripe";
  operateur?: "orange" | "airtel" | "mvola";
  banque?: string;
  justificatif: File | null;
}

export const CommandeModal: React.FC<CommandeModalProps> = ({
  isOpen,
  onClose,
  produit,
  quantity,
}) => {
  const { user } = useAuth();
  if (!user) return null;
  // console.log(user.dateNaissance);

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setNumeroCommande] = useState("");
  const [formData, setFormData] = useState<FormData>({
    nom: user.name,
    prenom: user.firstName,
    cin: user.numCin,
    email: user.email,
    telephone: user.telephone,
    dateNaissance: new Date(user.dateNaissance),
    adresse: user.adresse,
    ville: "",
    codePostal: "",
    complementAdresse: "",
    pointRepere: "",
    methodePaiement: "stripe",
    operateur: "orange",
    banque: "bni",
    justificatif: null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { createOrder, addToCart } = useCart();
  if (!isOpen) return null;

  const totalProduit = produit.prix * quantity;
  const commissionPlateforme = Math.round(totalProduit * 0.1);
  const totalFinal = totalProduit;

  const handleInputChange = (
    field: keyof FormData,
    value: string | File | null
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.nom.trim()) newErrors.nom = "Le nom est requis";
        if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis";
        if (!formData.cin.trim()) newErrors.cin = "Le CIN est requis";
        if (!formData.email.trim()) newErrors.email = "L'email est requis";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
          newErrors.email = "Format d'email invalide";
        if (!formData.telephone.trim())
          newErrors.telephone = "Le téléphone est requis";
        // if (!formData.dateNaissance)
        //   newErrors.dateNaissance = "La date de naissance est requise";
        break;

      case 2:
        if (!formData.adresse.trim())
          newErrors.adresse = "L'adresse est requise";
        if (!formData.ville.trim()) newErrors.ville = "La ville est requise";
        if (!formData.codePostal.trim())
          newErrors.codePostal = "Le code postal est requis";
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsSubmitting(true);

    // Génération du numéro de commande
    const timestamp = Date.now();
    const commandeId = `CMD-${timestamp}`;
    setNumeroCommande(commandeId);

    try {
      // Simulation du traitement de commande
      // await new Promise((resolve) => setTimeout(resolve, 3000));
      const item = await addToCart(produit.id, 1);
      const livraison = {
        adresse: formData.adresse,
        ville: formData.ville,
        region: formData.adresse,
        codePostal: formData.codePostal,
      };
      const paiement = {
        method: "stripe",
        note: "",
      };
      await createOrder({ livraison, paiement }, item);

      // Déterminer le statut selon le mode de paiement
      let statut = "";
      if (formData.methodePaiement === "stripe") {
        statut = "Paiement confirmé automatiquement";
      } else {
        statut = "En attente de validation du paiement";
      }

      alert(
        `🎉 COMMANDE CONFIRMÉE !\n\n📋 Numéro: ${commandeId}\n📦 Produit: ${
          produit.nom
        }\n🏪 Boutique: ${produit.boutique.nom}\n💰 Total: ${formatMGA(
          totalFinal
        )}\n📊 Statut: ${statut}\n\n📧 Confirmation envoyée à ${
          formData.email
        }\n📱 SMS envoyé au ${
          formData.telephone
        }\n\n🚚 Vous serez contacté pour la livraison`
      );

      // Fermeture automatique après succès
      onClose();
    } catch (error) {
      console.log(error);
      // alert(
      //   "❌ Erreur lors de la validation de la commande. Veuillez réessayer."
      // );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepper = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
              step <= currentStep
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
            }`}
          >
            {step}
          </div>
          {step < 4 && (
            <div
              className={`w-16 h-0.5 mx-2 ${
                step < currentStep
                  ? "bg-blue-600"
                  : "bg-gray-200 dark:bg-gray-700"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <UserIcon className="h-6 w-6 text-blue-500" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Informations personnelles
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Nom *
          </label>
          <input
            type="text"
            value={formData.nom}
            onChange={(e) => handleInputChange("nom", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          {errors.nom && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.nom}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Prénom *
          </label>
          <input
            type="text"
            value={formData.prenom}
            onChange={(e) => handleInputChange("prenom", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          {errors.prenom && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.prenom}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <IdentificationIcon className="h-4 w-4 inline mr-1" />
          Numéro CIN *
        </label>
        <input
          type="text"
          value={formData.cin}
          onChange={(e) => handleInputChange("cin", e.target.value)}
          placeholder="123456789012"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        {errors.cin && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.cin}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <EnvelopeIcon className="h-4 w-4 inline mr-1" />
            Email *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <PhoneIcon className="h-4 w-4 inline mr-1" />
            Téléphone *
          </label>
          <input
            type="tel"
            value={formData.telephone}
            onChange={(e) => handleInputChange("telephone", e.target.value)}
            placeholder="+261 32 12 345 67"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          {errors.telephone && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.telephone}
            </p>
          )}
        </div>
      </div>

      {/* <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <CalendarDaysIcon className="h-4 w-4 inline mr-1" />
          Date de naissance *
        </label>
        <input
          type="date"
          value={formData.dateNaissance.toISOString().split("T")[0]}
          onChange={(e) => handleInputChange("dateNaissance", e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        {errors.dateNaissance && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.dateNaissance}
          </p>
        )}
      </div> */}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <MapPinIcon className="h-6 w-6 text-emerald-500" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Adresse de livraison
        </h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <HomeIcon className="h-4 w-4 inline mr-1" />
          Adresse complète *
        </label>
        <textarea
          value={formData.adresse}
          onChange={(e) => handleInputChange("adresse", e.target.value)}
          rows={3}
          placeholder="Numéro, rue, quartier..."
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        {errors.adresse && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.adresse}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <MapIcon className="h-4 w-4 inline mr-1" />
            Ville *
          </label>
          <input
            type="text"
            value={formData.ville}
            onChange={(e) => handleInputChange("ville", e.target.value)}
            placeholder="Antananarivo"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          {errors.ville && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.ville}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Code postal *
          </label>
          <input
            type="text"
            value={formData.codePostal}
            onChange={(e) => handleInputChange("codePostal", e.target.value)}
            placeholder="101"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          {errors.codePostal && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.codePostal}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Complément d'adresse (optionnel)
        </label>
        <input
          type="text"
          value={formData.complementAdresse}
          onChange={(e) =>
            handleInputChange("complementAdresse", e.target.value)
          }
          placeholder="Appartement, étage, bâtiment..."
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Point de repère (optionnel)
        </label>
        <input
          type="text"
          value={formData.pointRepere}
          onChange={(e) => handleInputChange("pointRepere", e.target.value)}
          placeholder="Près de l'école, face à la pharmacie..."
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <CreditCardIcon className="h-6 w-6 text-purple-500" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Paiement en ligne uniquement
        </h3>
      </div>

      {/* Sélection du mode de paiement */}
      <div className="space-y-4">
        <h4 className="text-lg font-medium text-gray-900 dark:text-white">
          Choisissez votre mode de paiement
        </h4>

        <div className="grid grid-cols-1 gap-4">Stripe</div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <DocumentCheckIcon className="h-6 w-6 text-green-500" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Récapitulatif de la commande
        </h3>
      </div>

      {/* Produit commandé */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">
          Produit commandé
        </h4>
        <div className="flex items-center space-x-4">
          <img
            src={produit.image}
            alt={produit.nom}
            className="w-16 h-16 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h5 className="font-medium text-gray-900 dark:text-white">
              {produit.nom}
            </h5>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Par {produit.boutique.nom}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Quantité: {quantity}
            </p>
          </div>
          <div className="text-right">
            <p className="font-bold text-gray-900 dark:text-white">
              {formatMGA(totalProduit)}
            </p>
          </div>
        </div>
      </div>

      {/* Informations client */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">
          Informations client
        </h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600 dark:text-gray-400">Nom:</span>
            <span className="ml-2 text-gray-900 dark:text-white">
              {formData.prenom} {formData.nom}
            </span>
          </div>
          <div>
            <span className="text-gray-600 dark:text-gray-400">Email:</span>
            <span className="ml-2 text-gray-900 dark:text-white">
              {formData.email}
            </span>
          </div>
          <div>
            <span className="text-gray-600 dark:text-gray-400">Téléphone:</span>
            <span className="ml-2 text-gray-900 dark:text-white">
              {formData.telephone}
            </span>
          </div>
          <div>
            <span className="text-gray-600 dark:text-gray-400">CIN:</span>
            <span className="ml-2 text-gray-900 dark:text-white">
              {formData.cin}
            </span>
          </div>
        </div>
      </div>

      {/* Adresse de livraison */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">
          Adresse de livraison
        </h4>
        <div className="text-sm text-gray-900 dark:text-white">
          <p>{formData.adresse}</p>
          {formData.complementAdresse && <p>{formData.complementAdresse}</p>}
          <p>
            {formData.ville} {formData.codePostal}
          </p>
          {formData.pointRepere && (
            <p className="text-gray-600 dark:text-gray-400">
              Point de repère: {formData.pointRepere}
            </p>
          )}
        </div>
      </div>

      {/* Mode de paiement */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">
          Mode de paiement
        </h4>

        <div className="flex items-center space-x-3">Stripe</div>
      </div>

      {/* Total */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Sous-total produit:
            </span>
            <span className="text-sm text-gray-900 dark:text-white">
              {formatMGA(totalProduit)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Commission plateforme (10%):
            </span>
            <span className="text-sm text-gray-900 dark:text-white">
              {formatMGA(commissionPlateforme)}
            </span>
          </div>
          <div className="border-t border-blue-200 dark:border-blue-700 pt-2">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                Total à payer:
              </span>
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                {formatMGA(totalFinal)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <CheckCircleIcon className="h-5 w-5 text-green-500" />
          <div>
            <p className="text-sm font-medium text-green-800 dark:text-green-200">
              Prêt à confirmer votre commande
            </p>
            <p className="text-xs text-green-700 dark:text-green-300">
              Vous recevrez une confirmation par email et SMS après validation
              du paiement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return "Informations personnelles";
      case 2:
        return "Adresse de livraison";
      case 3:
        return "Paiement en ligne";
      case 4:
        return "Récapitulatif";
      default:
        return "";
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[95vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Finaliser ma commande
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Étape {currentStep}/4: {getStepTitle()}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Stepper */}
          {renderStepper()}

          {/* Form Content */}
          <div className="mb-8">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="flex items-center"
              >
                <XMarkIcon className="h-4 w-4 mr-2" />
                Annuler
              </Button>
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  className="flex items-center"
                >
                  <ArrowLeftIcon className="h-4 w-4 mr-2" />
                  Précédent
                </Button>
              )}
            </div>

            {currentStep < 4 ? (
              <Button
                variant="primary"
                onClick={handleNext}
                className="flex items-center"
              >
                Suivant
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handleSubmit}
                isLoading={isSubmitting}
                className="flex items-center bg-green-600 hover:bg-green-700"
              >
                <CheckCircleIcon className="h-4 w-4 mr-2" />
                Confirmer la commande
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
