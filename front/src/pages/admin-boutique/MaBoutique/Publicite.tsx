import React, { useState } from "react";
import { PubliciteChart } from "../../../components/charts/PubliciteChart";
import {
  MegaphoneIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  PlayIcon,
  PauseIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  PhotoIcon,
  VideoCameraIcon,
  DocumentTextIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import { Button } from "../../../components/common/Button";
import { formatMGA } from "../../../utils/formatMoney";
import { PubliciteForAdminBoutique } from "../../../types/administration/publicite";
import { usePublicite } from "../../../hooks/usePublicites";

export const Publicite: React.FC = () => {
  const { publicitesAdminBoutique, setPublicitesAdminBoutique, loading } =
    usePublicite({
      type: "admin-boutique",
    });
  const [selectedCampagne, setSelectedCampagne] =
    useState<PubliciteForAdminBoutique | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<
    "view" | "edit" | "create" | "delete"
  >("view");
  const [activeTab, setActiveTab] = useState("publicites");

  const getStatusBadge = (statut: string) => {
    const baseClasses =
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (statut) {
      case "active":
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      case "pausee":
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`;
      case "terminee":
        return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200`;
      case "brouillon":
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`;
      default:
        return baseClasses;
    }
  };

  const getStatusIcon = (statut: string) => {
    switch (statut) {
      case "active":
        return <CheckCircleIcon className="h-4 w-4" />;
      case "pausee":
        return <PauseIcon className="h-4 w-4" />;
      case "terminee":
        return <XCircleIcon className="h-4 w-4" />;
      case "brouillon":
        return <ClockIcon className="h-4 w-4" />;
      default:
        return <ClockIcon className="h-4 w-4" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "banniere":
        return <PhotoIcon className="h-4 w-4" />;
      case "carrousel":
        return <PhotoIcon className="h-4 w-4" />;
      case "video":
        return <VideoCameraIcon className="h-4 w-4" />;
      case "texte":
        return <DocumentTextIcon className="h-4 w-4" />;
      default:
        return <MegaphoneIcon className="h-4 w-4" />;
    }
  };

  const handleAction = (
    campagne: PubliciteForAdminBoutique | null,
    action: typeof modalType
  ) => {
    setSelectedCampagne(campagne);
    setModalType(action);
    setShowModal(true);
  };

  const toggleCampagneStatus = (campagneId: string) => {
    setPublicitesAdminBoutique((prev) =>
      prev.map((c) =>
        c.id === campagneId
          ? {
              ...c,
              statut:
                c.statutCampagne === "active"
                  ? ("pausee" as const)
                  : ("active" as const),
            }
          : c
      )
    );
  };
  const getTypeBadge = (type: string) => {
    const baseClasses =
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (type) {
      case "banniere":
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`;
      case "carrousel":
        return `${baseClasses} bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200`;
      case "texte":
        return `${baseClasses} bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200`;
      case "video":
        return `${baseClasses} bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200`;
      default:
        return baseClasses;
    }
  };
  const stats = {
    totalCampagnes: publicitesAdminBoutique.length,
    actives: publicitesAdminBoutique.filter(
      (c) => c.statutCampagne === "active"
    ).length,
    budgetTotal: publicitesAdminBoutique.reduce((sum, c) => sum + c.budget, 0),
    depenseTotal: publicitesAdminBoutique.reduce(
      (sum, c) => sum + c.depense,
      0
    ),
    impressionsTotal: publicitesAdminBoutique.reduce(
      (sum, c) => sum + c.impressions,
      0
    ),
    clicsTotal: publicitesAdminBoutique.reduce((sum, c) => sum + c.clics, 0),
    conversionsTotal: publicitesAdminBoutique.reduce(
      (sum, c) => sum + c.conversions,
      0
    ),
    ctrMoyen:
      publicitesAdminBoutique.reduce((sum, c) => sum + c.ctr, 0) /
      publicitesAdminBoutique.length,
  };

  const renderCampagnes = () => (
    <div className="space-y-6">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Campagnes actives
              </p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {stats.actives}
              </p>
            </div>
            <MegaphoneIcon className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Budget utilisé
              </p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {Math.round((stats.depenseTotal / stats.budgetTotal) * 100) ||
                  0}
                %
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {formatMGA(stats.depenseTotal)} / {formatMGA(stats.budgetTotal)}
              </p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total impressions
              </p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {stats.impressionsTotal.toLocaleString()}
              </p>
            </div>
            <EyeIcon className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                CTR moyen
              </p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {stats.ctrMoyen ? stats.ctrMoyen.toFixed(1) : 0}%
              </p>
            </div>
            <ChartBarIcon className="h-8 w-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Liste des publicites */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Campagne
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Budget
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {publicitesAdminBoutique.map((campagne) => (
                <tr
                  key={campagne.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      {getTypeIcon(campagne.type)}
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {campagne.titre}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {new Date(campagne.dateDebut).toLocaleDateString(
                            "fr-FR"
                          )}{" "}
                          -{" "}
                          {new Date(campagne.dateFin).toLocaleDateString(
                            "fr-FR"
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        campagne.type === "banniere"
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          : campagne.type === "video"
                          ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          : campagne.type === "carrousel"
                          ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                          : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      }`}
                    >
                      {campagne.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {formatMGA(campagne.depense)} /{" "}
                      {formatMGA(campagne.budget)}
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{
                          width: `${
                            (campagne.depense / campagne.budget) * 100
                          }%`,
                        }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {campagne.impressions.toLocaleString()} vues
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {campagne.clics} clics • CTR: {campagne.ctr}%
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getStatusBadge(campagne.statutCampagne)}>
                      {getStatusIcon(campagne.statutCampagne)}
                      <span className="ml-1">{campagne.statutCampagne}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAction(campagne, "view")}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Voir détails"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => toggleCampagneStatus(campagne.id)}
                        className={`${
                          campagne.statutCampagne === "active"
                            ? "text-yellow-600 hover:text-yellow-700 dark:text-yellow-400 dark:hover:text-yellow-300"
                            : "text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                        }`}
                        title={
                          campagne.statutCampagne === "active"
                            ? "Mettre en pause"
                            : "Activer"
                        }
                      >
                        {campagne.statutCampagne === "active" ? (
                          <PauseIcon className="h-4 w-4" />
                        ) : (
                          <PlayIcon className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        onClick={() => handleAction(campagne, "edit")}
                        className="text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                        title="Modifier"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction(campagne, "delete")}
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
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      {/* Graphiques de performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Impressions et clics
          </h2>
          <PubliciteChart type="impressions" />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Répartition du budget
          </h2>
          <PubliciteChart type="budget" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Performance par type
          </h2>
          <PubliciteChart type="repartition" />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Métriques clés
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                CTR moyen
              </span>
              <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                {stats.ctrMoyen.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Conversions totales
              </span>
              <span className="text-lg font-bold text-green-600 dark:text-green-400">
                {stats.conversionsTotal}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                ROI moyen
              </span>
              <span className="text-lg font-bold text-orange-600 dark:text-orange-400">
                {(
                  ((stats.conversionsTotal * 50000 - stats.depenseTotal) /
                    stats.depenseTotal) *
                  100
                ).toFixed(1)}
                %
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModal = () => {
    // alert("Je ne comprends pas");
    console.log("selectedCampagne", selectedCampagne);
    if (!showModal) return null;

    console.log("Non");
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-100">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {modalType === "view" && selectedCampagne && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Détails de la publicité
                </h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Titre
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedCampagne.titre}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Boutique émettrice
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedCampagne.boutique}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Type de publicité
                      </label>
                      <span className={getTypeBadge(selectedCampagne.type)}>
                        {selectedCampagne.type}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Statut
                      </label>
                      <span
                        className={getStatusBadge(
                          selectedCampagne.statutCampagne
                        )}
                      >
                        {getStatusIcon(selectedCampagne.statutCampagne)}
                        <span className="ml-1">
                          {selectedCampagne.statutCampagne}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Description
                    </label>
                    <p className="text-gray-900 dark:text-white">
                      {selectedCampagne.description}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Contenu
                    </label>
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <p className="text-gray-900 dark:text-white">
                        {selectedCampagne.contenu}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        {/* Durée souhaitée */}
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {/* {selectedCampagne.duree} jours */}
                      </p>
                    </div>
                  </div>

                  {/* Prévisualisation */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Prévisualisation
                    </label>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                      <MegaphoneIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400">
                        Prévisualisation de la publicité "
                        {selectedCampagne.type}"
                      </p>
                      <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                        Mode simulation d'affichage sur la plateforme
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {modalType === "delete" && selectedCampagne && (
              <>
                <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-4">
                  Suppression définitive
                </h3>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                  <div className="flex items-center">
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-500 mr-2" />
                    <p className="text-red-700 dark:text-red-400">
                      Cette action est irréversible. La publicité "
                      {selectedCampagne.titre}" sera définitivement supprimée.
                    </p>
                  </div>
                </div>
              </>
            )}
            {modalType === "create" && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Détails de la publicité
                </h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Titre
                      </label>
                      <p className="text-gray-900 dark:text-white"></p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Boutique émettrice
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Type de publicité
                      </label>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Statut
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Description
                    </label>
                    <p className="text-gray-900 dark:text-white"></p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Contenu
                    </label>
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <p className="text-gray-900 dark:text-white"></p>
                    </div>
                  </div>

                  {/* Prévisualisation */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Prévisualisation
                    </label>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                      <MegaphoneIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400">
                        Prévisualisation de la publicité "
                      </p>
                      <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                        Mode simulation d'affichage sur la plateforme
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
            <div className="flex justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                {modalType === "view" ? "Fermer" : "Annuler"}
              </Button>
              {modalType !== "view" && (
                <Button
                  variant={modalType === "delete" ? "danger" : "danger"}
                  onClick={() => {
                    console.log("I'm the boss");
                  }}
                  isLoading={loading}
                >
                  {modalType === "delete" && "Supprimer définitivement"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };
  const tabs = [
    { id: "publicites", name: "Mes publicites", icon: MegaphoneIcon },
    // { id: "analytics", name: "Analytics", icon: ChartBarIcon },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Publicité & Marketing
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gérez vos publicites publicitaires et analysez leurs performances
          </p>
        </div>
        <div className="flex items-center space-x-3">
          {/* <Button variant="outline" size="sm">
            <ChartBarIcon className="h-4 w-4 mr-2" />
            Rapport détaillé
          </Button> */}
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleAction(null, "create")}
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Nouvelle campagne
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              <tab.icon className="h-5 w-5 mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === "publicites" && renderCampagnes()}
      {activeTab === "analytics" && renderAnalytics()}
      {renderModal()}
    </div>
  );
};
