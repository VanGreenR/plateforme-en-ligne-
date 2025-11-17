import React, { useState } from "react";
import { ValidationBoutiqueModal } from "../../components/admin/ValidationBoutiqueModal";
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  TrashIcon,
  PowerIcon,
  DocumentArrowDownIcon,
  BuildingStorefrontIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  PhoneIcon,
  EnvelopeIcon,
  DocumentArrowUpIcon,
} from "@heroicons/react/24/outline";
import { Button } from "../../components/common/Button";
import { useBoutique } from "../../hooks/useBoutiques";
import {
  Boutique,
  BoutiqueCreationForm,
} from "../../types/administration/boutique";
import HistoriqueMouvement from "../../components/admin/Historique";
import { useHistorique } from "../../hooks/useHistoriques";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import api from "../../utils/api";
const categories = [
  "Électronique",
  "Mode",
  "Alimentaire",
  "Maison & Jardin",
  "Beauté & Santé",
  "Sport & Loisirs",
  "Automobile",
  "Livres & Médias",
  "Artisanat",
  "Autre",
];

export const GestionBoutiques: React.FC = () => {
  const {
    boutiques,
    setBoutiques,
    updateBoutique,
    deactivateBoutique,
    createBoutique,
  } = useBoutique();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("tous");
  const [selectedBoutique, setSelectedBoutique] = useState<Boutique | null>(
    null
  );

  
  const generatePassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<
    | "view"
    | "edit"
    | "delete"
    | "activate"
    | "deactivate"
    | "contact"
    | "create"
  >("view");
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [contactForm, setContactForm] = useState({
    sujet: "",
    message: "",
    priorite: "normale" as "basse" | "normale" | "haute",
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.nom.trim()) newErrors.nom = "Le nom est requis";
        if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis";
        if (!formData.email.trim()) newErrors.email = "L'email est requis";
        if (!formData.telephone.trim())
          newErrors.telephone = "Le téléphone est requis";
        break;

      case 2:
        if (!formData.nomBoutique.trim())
          newErrors.nomBoutique = "Le nom de la boutique est requis";
        if (!formData.description.trim())
          newErrors.description = "La description est requise";
        if (!formData.categorie)
          newErrors.categorie = "La catégorie est requise";
        if (!formData.adresse.trim())
          newErrors.adresse = "L'adresse est requise";
        if (!formData.telephoneBoutique.trim())
          newErrors.telephoneBoutique = "Le téléphone est requis";
        if (!formData.emailBoutique.trim())
          newErrors.emailBoutique = "L'email est requis";
        break;

      case 3:
        if (!formData.licenceCommerciale)
          newErrors.licenceCommerciale = "La licence commerciale est requise";
        if (!formData.image)
          newErrors.image = "La pièce d'identité est requise";
        break;

      case 4:
        if (!formData.experience.trim())
          newErrors.experience = "L'expérience est requise";
        if (!formData.objectifs.trim())
          newErrors.objectifs = "Les objectifs sont requis";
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
    if (!validateStep(4)) return;

    setIsSubmitting(true);

    try {
      console.log(formData)
      const response = await createBoutique({...formData, fromAdmin: 'true' ,password: generatePassword()});
      console.log("===========", response);
      setShowModal(false);
    } catch (error) {
      // alert("Erreur lors de l'envoi de la demande");
      alert(
        "Erreur lors de l'envoie de la creation \n Verifier les informations" +
          error
      );

      console.error("Erreur lors de l'envoi:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // const [formData, setFormData] = useState({
  //   nom: "",
  //   slug: "",
  //   email: "",
  //   telephone: "",
  //   categorie: "",
  //   description: "",
  //   image: "",
  //   licence: "",
  //   adresse: "",
  //   objectifs: "",
  //   experience: "",
  //   motivation: "",

  //   // Partie utilisateur lié (admin de la boutique)
  //   userId: "",
  //   userName: "",
  //   userEmail: "",
  //   userTelephone: "",
  //   userAdresse: "",
  //   userAvatar: "",
  // });

  const [formData, setFormData] = useState<BoutiqueCreationForm>({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    nomBoutique: "",
    description: "",
    categorie: "",
    adresse: "",
    telephoneBoutique: "",
    emailBoutique: "",
    siteWeb: "",
    licenceCommerciale: null,
    image: null,
    experience: "",
    objectifs: "",
    motivation: "",
    fromAdmin: 'true',
    statut: "actif",
  });

  const { historiques } = useHistorique("boutique");
  const filteredBoutiques = boutiques.filter((boutique) => {
    const matchesSearch =
      boutique.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      boutique.owner?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      boutique.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "tous" || boutique.statut === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (statut: string) => {
    switch (statut) {
      case "actif":
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case "inactif":
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      case "en-attente":
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge: any = (statut: string) => {
    const baseClasses =
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (statut) {
      case "actif":
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      case "inactif":
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200`;
      case "en-attente":
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`;
      default:
        return baseClasses;
    }
  };

  const handleAction = (
    boutique: Boutique,
    action:
      | "view"
      | "create"
      | "edit"
      | "delete"
      | "activate"
      | "deactivate"
      | "contact"
  ) => {
    if (action === "create") {
      setFormData({
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        nomBoutique: "",
        description: "",
        categorie: "",
        adresse: "",
        telephoneBoutique: "",
        emailBoutique: "",
        siteWeb: "",
        licenceCommerciale: null,
        image: null,
        experience: "",
        objectifs: "",
        fromAdmin: 'true',
        motivation: "",
        statut: "actif",
      });
    }
    setSelectedBoutique(boutique);
    setModalType(action);
    setShowModal(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };
  const handleValidation = (boutique: Boutique) => {
    setSelectedBoutique(boutique);
    setShowValidationModal(true);
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: keyof BoutiqueCreationForm
  ) => {
    const file = e.target.files?.[0] || null;

    console.log("change file", file);

    setFormData((prev) => ({ ...prev, [fieldName]: file }));

    // IMPORTANT : réinitialiser la valeur pour pouvoir recliquer
    e.target.value = "";

    if (errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: "" }));
    }
  };

  // =======================================================================================================================================////////////////

  const renderStepper = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step <= currentStep
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
            }`}
          >
            {step}
          </div>
          {step < 4 && (
            <div
              className={`w-12 h-0.5 mx-2 ${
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
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Informations personnelles
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Nom de l'utilisateur*
          </label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleInputChange}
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
            Prénom de l'utilisateur*
          </label>
          <input
            type="text"
            name="prenom"
            value={formData.prenom}
            onChange={handleInputChange}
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
          Email de l'utilisateur*
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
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
          Téléphone de l'utilisateur*
        </label>
        <input
          type="tel"
          name="telephone"
          value={formData.telephone}
          onChange={handleInputChange}
          placeholder="+261 XX XX XXX XX"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        {errors.telephone && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.telephone}
          </p>
        )}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Informations de la boutique
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Nom de la boutique *
        </label>
        <input
          type="text"
          name="nomBoutique"
          value={formData.nomBoutique}
          onChange={handleInputChange}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        {errors.nomBoutique && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.nomBoutique}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Description *
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.description}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Catégorie *
        </label>
        <select
          name="categorie"
          value={formData.categorie}
          onChange={handleInputChange}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="">Sélectionnez une catégorie</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.categorie && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.categorie}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Adresse *
        </label>
        <input
          type="text"
          name="adresse"
          value={formData.adresse}
          onChange={handleInputChange}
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
            Téléphone boutique *
          </label>
          <input
            type="tel"
            name="telephoneBoutique"
            value={formData.telephoneBoutique}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          {errors.telephoneBoutique && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.telephoneBoutique}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Email boutique *
          </label>
          <input
            type="email"
            name="emailBoutique"
            value={formData.emailBoutique}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          {errors.emailBoutique && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.emailBoutique}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Site web (optionnel)
        </label>
        <input
          type="url"
          name="siteWeb"
          value={formData.siteWeb}
          onChange={handleInputChange}
          placeholder="https://..."
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Upload des documents
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Licence commerciale * (PDF, JPG, PNG)
        </label>
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
          <DocumentArrowUpIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => {
              console.log(e);
              handleFileChange(e, "licenceCommerciale");
            }}
            className="hidden" // ✔️ CACHÉ → SEUL le label reçoit le clic
            id="licence"
          />
          <label
            htmlFor="licence"
            className="cursor-pointer text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
          >
            Cliquez pour sélectionner un fichier
          </label>
          {formData.licenceCommerciale && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {formData.licenceCommerciale.name}
            </p>
          )}
        </div>
        {errors.licenceCommerciale && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.licenceCommerciale}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Image * (JPG, PNG, JPEG)
        </label>
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
          <DocumentArrowUpIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            onClick={() => {
              console.log("clicked");
            }}
            onChange={(e) => handleFileChange(e, "image")}
            id="identite"
            className="hidden"
          />
          <label
            htmlFor="identite"
            className="cursor-pointer text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
          >
            Cliquez pour sélectionner un fichier
          </label>
          {formData.image && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {formData.image.name}
            </p>
          )}
        </div>
        {errors.image && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.image}
          </p>
        )}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Expérience & Motivation
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Expérience dans le commerce *
        </label>
        <textarea
          name="experience"
          value={formData.experience}
          onChange={handleInputChange}
          rows={4}
          placeholder="Décrivez leurs expériences dans le commerce..."
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        {errors.experience && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.experience}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Objectifs de vente *
        </label>
        <textarea
          name="objectifs"
          value={formData.objectifs}
          onChange={handleInputChange}
          rows={4}
          placeholder="Quels sont ses objectifs de vente sur le plateforme ?"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        {errors.objectifs && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.objectifs}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Motivation (optionnel)
        </label>
        <textarea
          name="motivation"
          value={formData.motivation}
          onChange={handleInputChange}
          rows={3}
          placeholder="Pourquoi souhaite-il rejoindre le plateforme ?"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>
    </div>
  );

  const handleValidationConfirm = async (
    boutiqueId: string,
    { email, password }: { email: string; password: string }
  ) => {
    // Mettre à jour le statut de la boutique
    setBoutiques((prev) =>
      prev.map((b) =>
        b.id === boutiqueId ? { ...b, statut: "actif" as const } : b
      )
    );
    await updateBoutique(boutiqueId, { email, password });
    // Simulation de création de compte et envoi d'email
    alert(
      `✅ Boutique validée avec succès !\n\n📧 Email envoyé à ${selectedBoutique?.email}\n🔑 Le partenaire peut maintenant se connecter à l'espace Admin Boutique.`
    );

    setShowValidationModal(false);
    setSelectedBoutique(null);
  };

  const handleCreateNewBoutique = () => {
    setModalType("create");
    setFormData({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
      nomBoutique: "",
      description: "",
      categorie: "",
      adresse: "",
      telephoneBoutique: "",
      emailBoutique: "",
      siteWeb: "",
      licenceCommerciale: null,
      image: null,
      experience: "",
      objectifs: "",
      motivation: "",
      statut: "actif",
    });
    setShowModal(true);
  };

  const confirmAction = async () => {
    // if (!selectedBoutique) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    switch (modalType) {
      case "activate":
        setBoutiques((prev) =>
          prev.map((b) =>
            b.id === selectedBoutique?.id
              ? { ...b, statut: "actif" as const }
              : b
          )
        );
        break;
      case "deactivate":
        setBoutiques((prev) =>
          prev.map((b) =>
            b.id === selectedBoutique?.id
              ? { ...b, statut: "inactif" as const }
              : b
          )
        );
        await deactivateBoutique(selectedBoutique?.id || "");
        break;
      case "delete":
        setBoutiques((prev) =>
          prev.filter((b) => b.id !== selectedBoutique?.id)
        );
        await api.post("api/boutique/delete-boutique/" + selectedBoutique?.id);
        alert("Boutique supprimé avec succès");

        break;
      case "contact":
        // Simulation d'envoi de message
        break;
      case "create":
        // const newBoutique: BoutiqueCreationForm = {
        //   nom: formData.nom,
        //   prenom: formData.prenom,
        //   telephone: formData.telephone,
        //   emailBoutique: formData.emailBoutique,
        //   telephoneBoutique: formData.telephoneBoutique,
        //   categorie: formData.categorie,
        //   description: formData.description,
        //   image: formData.image || null,
        //   licenceCommerciale: formData.licenceCommerciale || null,
        //   adresse: formData.adresse || "",
        //   objectifs: formData.objectifs || "",
        //   experience: formData.experience || "",
        //   motivation: formData.motivation || "",
        //   email: formData.email,
        //   nomBoutique: formData.nom,

        //   siteWeb: formData.siteWeb,
        // };

        // setBoutiques((prev) => [...prev, newBoutique]);
        break;
    }

    setIsLoading(false);
    setShowModal(false);
    setSelectedBoutique(null);
  };

  const stats = {
    total: boutiques.length,
    actives: boutiques.filter((b) => b.statut === "actif").length,
    enAttente: boutiques.filter((b) => b.statut === "en-attente").length,
    inactives: boutiques.filter((b) => b.statut === "inactif").length,
  };

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {modalType === "view" && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Détails de la boutique
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Nom de la boutique
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedBoutique?.nom}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Responsable
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedBoutique?.owner?.name}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedBoutique?.email}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Téléphone
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedBoutique?.telephone}
                      </p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Description
                    </label>
                    <p className="text-gray-900 dark:text-white">
                      {selectedBoutique?.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Statut
                      </label>
                      <span
                        className={getStatusBadge(selectedBoutique?.statut)}
                      >
                        {selectedBoutique?.statut}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Admin référent
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedBoutique?.owner?.name}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {modalType === "contact" && selectedBoutique && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Contacter {selectedBoutique.nom}
                </h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedBoutique.owner?.name}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center">
                            <EnvelopeIcon className="h-4 w-4 mr-1" />
                            {selectedBoutique.email}
                          </div>
                          <div className="flex items-center">
                            <PhoneIcon className="h-4 w-4 mr-1" />
                            {selectedBoutique.telephone}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Sujet *
                    </label>
                    <input
                      type="text"
                      value={contactForm.sujet}
                      onChange={(e) =>
                        setContactForm((prev) => ({
                          ...prev,
                          sujet: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Objet de votre message"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Priorité
                    </label>
                    <select
                      value={contactForm.priorite}
                      onChange={(e) =>
                        setContactForm((prev) => ({
                          ...prev,
                          priorite: e.target.value as any,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="basse">Basse</option>
                      <option value="normale">Normale</option>
                      <option value="haute">Haute</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Votre message à la boutique..."
                    />
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Le message sera envoyé par email à{" "}
                      {selectedBoutique.email} et créera automatiquement un
                      ticket de support.
                    </p>
                  </div>
                </div>
              </>
            )}

            {modalType === "create" && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Créer une nouvelle boutique
                </h3>

                {renderStepper()}
                <div className="mb-8">
                  {currentStep === 1 && renderStep1()}
                  {currentStep === 2 && renderStep2()}
                  {currentStep === 3 && renderStep3()}
                  {currentStep === 4 && renderStep4()}
                </div>
                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    className="flex items-center"
                  >
                    <ArrowLeftIcon className="h-4 w-4 mr-2" />
                    Précédent
                  </Button>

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
                      className="flex items-center"
                    >
                      Creer la boutique
                    </Button>
                  )}
                </div>
                <div className="mt-6 text-center">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    <ArrowLeftIcon className="h-4 w-4 mr-1" />
                    Annuler
                  </button>
                </div>
              </>
            )}

            {(modalType === "activate" || modalType === "deactivate") && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {modalType === "activate"
                    ? "Activer la boutique"
                    : "Désactiver la boutique"}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Êtes-vous sûr de vouloir{" "}
                  {modalType === "activate" ? "activer" : "désactiver"} la
                  boutique "{selectedBoutique?.nom}" ?
                </p>
                <div
                  className={`${
                    modalType === "activate"
                      ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                      : "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800"
                  } border rounded-lg p-4`}
                >
                  <p
                    className={`text-sm ${
                      modalType === "activate"
                        ? "text-green-700 dark:text-green-300"
                        : "text-yellow-700 dark:text-yellow-300"
                    }`}
                  >
                    {modalType === "activate"
                      ? "La boutique sera visible sur la plateforme et pourra recevoir des commandes."
                      : "La boutique sera masquée de la plateforme et ne pourra plus recevoir de commandes."}
                  </p>
                </div>
              </>
            )}

            {modalType === "delete" && (
              <>
                <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-4">
                  Suppression définitive
                </h3>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                  <div className="flex items-center">
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-500 mr-2" />
                    <p className="text-red-700 dark:text-red-400">
                      Cette action est irréversible. La boutique "
                      {selectedBoutique?.nom}" sera définitivement supprimée.
                    </p>
                  </div>
                </div>
              </>
            )}

            {modalType !== "create" && (
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  {modalType === "view" ? "Fermer" : "Annuler"}
                </Button>
                {modalType === "view" && selectedBoutique && (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => setModalType("contact")}
                    >
                      Contacter
                    </Button>
                    {selectedBoutique.statut === "en-attente" && (
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setShowModal(false);
                          handleValidation(selectedBoutique);
                        }}
                      >
                        Valider maintenant
                      </Button>
                    )}
                  </>
                )}
                {modalType !== "view" && (
                  <Button
                    variant={modalType === "delete" ? "danger" : "primary"}
                    onClick={confirmAction}
                    isLoading={isLoading}
                  >
                    {modalType === "contact" && "Envoyer le message"}
                    {modalType === "activate" && "Activer"}
                    {modalType === "deactivate" && "Désactiver"}
                    {modalType === "delete" && "Supprimer"}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gestion des Boutiques
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gérez toutes les boutiques de la plateforme
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const csvContent =
                "data:text/csv;charset=utf-8," +
                "ID,Nom,Responsable,Email,Telephone,Statut,Date Inscription\n" +
                boutiques
                  .map(
                    (b) =>
                      `${b.id},${b.nom},${b.owner?.name},${b.email},${b.telephone},${b.statut},${b.created_at}`
                  )
                  .join("\n");
              const encodedUri = encodeURI(csvContent);
              const link = document.createElement("a");
              link.setAttribute("href", encodedUri);
              link.setAttribute("download", "boutiques_export.csv");
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
          >
            <DocumentArrowDownIcon className="h-4 w-4 mr-2" />
            Exporter
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleCreateNewBoutique()}
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Nouvelle boutique
          </Button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total boutiques
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </p>
            </div>
            <BuildingStorefrontIcon className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Actives
              </p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {stats.actives}
              </p>
            </div>
            <CheckCircleIcon className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                En attente
              </p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                {stats.enAttente}
              </p>
            </div>
            <ClockIcon className="h-8 w-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Inactives
              </p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {stats.inactives}
              </p>
            </div>
            <XCircleIcon className="h-8 w-8 text-red-500" />
          </div>
        </div>
      </div>

      {/* Recherche et filtres */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par nom, responsable ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="tous">Tous les statuts</option>
              <option value="actif">Actif</option>
              <option value="en-attente">En attente</option>
              <option value="inactif">Inactif</option>
            </select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FunnelIcon className="h-4 w-4 mr-2" />
              Filtres
            </Button>
          </div>
        </div>
      </div>

      {/* Tableau des boutiques */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Boutique
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Responsable
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Admin référent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredBoutiques.map((boutique) => (
                <tr
                  key={boutique.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {boutique.nom}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        ID: {boutique.id}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {boutique.owner?.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Inscrit le{" "}
                      {new Date(boutique.created_at).toLocaleDateString(
                        "fr-FR"
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {boutique.email}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {boutique.telephone}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getStatusBadge(boutique.statut)}>
                      {getStatusIcon(boutique.statut)}
                      <span className="ml-1">{boutique.statut}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                    {" " + boutique.owner?.name}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAction(boutique, "view")}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Voir détails"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => handleAction(boutique, "contact")}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Contacter"
                      >
                        <EnvelopeIcon className="h-4 w-4" />
                      </button>
                      {boutique.statut === "en-attente" && (
                        <button
                          onClick={() => handleValidation(boutique)}
                          className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                          title="Valider"
                        >
                          <CheckCircleIcon className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        onClick={() =>
                          handleAction(
                            boutique,
                            boutique.statut === "actif"
                              ? "deactivate"
                              : "activate"
                          )
                        }
                        className={`${
                          boutique.statut === "actif"
                            ? "text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                            : "text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                        }`}
                        title={
                          boutique.statut === "actif" ? "Désactiver" : "Activer"
                        }
                      >
                        <PowerIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction(boutique, "delete")}
                        className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                        title="Supprimer"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <HistoriqueMouvement historiques={historiques} />

      {renderModal()}

      {/* Modal de validation */}
      {showValidationModal && selectedBoutique && (
        <ValidationBoutiqueModal
          isOpen={showValidationModal}
          onClose={() => {
            setShowValidationModal(false);
            setSelectedBoutique(null);
          }}
          boutique={selectedBoutique}
          onValidate={handleValidationConfirm}
        />
      )}
    </div>
  );
};
