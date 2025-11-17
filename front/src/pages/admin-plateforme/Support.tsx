import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  ChatBubbleLeftRightIcon,
  EnvelopeIcon,
  PhoneIcon,
  DocumentTextIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  PaperClipIcon,
  UserIcon,
  CalendarIcon,
  TagIcon,
  EyeIcon,
  ArrowUturnLeftIcon,
  PlusIcon,
  FunnelIcon,
  DocumentArrowDownIcon,
} from "@heroicons/react/24/outline";
import { Button } from "../../components/common/Button";

interface TicketSupport {
  id: string;
  numeroTicket: string;
  demandeur: {
    nom: string;
    prenom: string;
    email: string;
    telephone?: string;
    type: "boutique" | "client" | "assistant";
  };
  sujet: string;
  message: string;
  statut: "ouvert" | "en-cours" | "resolu" | "ferme";
  priorite: "basse" | "moyenne" | "haute" | "urgente";
  categorie: "technique" | "commercial" | "validation" | "formation" | "autre";
  dateCreation: string;
  derniereReponse?: string;
  assigneA?: string;
  piecesJointes: string[];
  conversation: {
    id: string;
    auteur: "demandeur" | "support";
    message: string;
    date: string;
    lu: boolean;
  }[];
}

const mockTickets: TicketSupport[] = [
  {
    id: "TKT001",
    numeroTicket: "TKT-2024-001",
    demandeur: {
      nom: "Rakoto",
      prenom: "Jean",
      email: "jean@epicerie-moderne.mg",
      telephone: "+261 32 12 345 67",
      type: "boutique",
    },
    sujet: "Problème de validation de boutique",
    message:
      "Bonjour, ma boutique est en attente de validation depuis 5 jours. Pouvez-vous m'aider ?",
    statut: "ouvert",
    priorite: "moyenne",
    categorie: "validation",
    dateCreation: "2024-12-20",
    piecesJointes: ["licence_commerciale.pdf"],
    conversation: [
      {
        id: "1",
        auteur: "demandeur",
        message:
          "Bonjour, ma boutique est en attente de validation depuis 5 jours. Pouvez-vous m'aider ?",
        date: "2024-12-20 10:30",
        lu: true,
      },
    ],
  },
  {
    id: "TKT002",
    numeroTicket: "TKT-2024-002",
    demandeur: {
      nom: "Andry",
      prenom: "Sophie",
      email: "sophie@fashion-style.mg",
      type: "boutique",
    },
    sujet: "Formation sur les outils de promotion",
    message:
      "Je souhaiterais une formation sur l'utilisation des outils de promotion et publicité.",
    statut: "en-cours",
    priorite: "basse",
    categorie: "formation",
    dateCreation: "2024-12-19",
    derniereReponse: "2024-12-19",
    assigneA: "Support Marie",
    piecesJointes: [],
    conversation: [
      {
        id: "1",
        auteur: "demandeur",
        message:
          "Je souhaiterais une formation sur l'utilisation des outils de promotion et publicité.",
        date: "2024-12-19 14:20",
        lu: true,
      },
      {
        id: "2",
        auteur: "support",
        message:
          "Bonjour Sophie, nous organisons des sessions de formation chaque semaine. Je vous envoie le planning.",
        date: "2024-12-19 15:30",
        lu: true,
      },
    ],
  },
  {
    id: "TKT003",
    numeroTicket: "TKT-2024-003",
    demandeur: {
      nom: "Rabe",
      prenom: "Paul",
      email: "paul@assistant.mg",
      type: "assistant",
    },
    sujet: "Problème technique - Dashboard",
    message:
      "Le dashboard ne charge pas correctement les statistiques depuis ce matin.",
    statut: "resolu",
    priorite: "haute",
    categorie: "technique",
    dateCreation: "2024-12-18",
    derniereReponse: "2024-12-18",
    assigneA: "Support Technique",
    piecesJointes: ["screenshot_error.png"],
    conversation: [
      {
        id: "1",
        auteur: "demandeur",
        message:
          "Le dashboard ne charge pas correctement les statistiques depuis ce matin.",
        date: "2024-12-18 09:15",
        lu: true,
      },
      {
        id: "2",
        auteur: "support",
        message:
          "Bonjour Paul, nous avons identifié le problème. Correction en cours.",
        date: "2024-12-18 10:30",
        lu: true,
      },
      {
        id: "3",
        auteur: "support",
        message:
          "Problème résolu ! Le cache a été vidé et les statistiques se chargent normalement.",
        date: "2024-12-18 11:45",
        lu: true,
      },
    ],
  },
];

export const Support: React.FC = () => {
  const [tickets, setTickets] = useState<TicketSupport[]>(mockTickets);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("tous");
  const [priorityFilter, setPriorityFilter] = useState<string>("tous");
  const [categorieFilter, setcategorieFilter] = useState<string>("tous");
  const [typeFilter, setTypeFilter] = useState<string>("tous");
  const [selectedTicket, setSelectedTicket] = useState<TicketSupport | null>(
    null
  );
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<
    "view" | "respond" | "assign" | "close" | "export"
  >("view");
  const [responseMessage, setResponseMessage] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.numeroTicket.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${ticket.demandeur.prenom} ${ticket.demandeur.nom}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      ticket.sujet.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "tous" || ticket.statut === statusFilter;
    const matchesPriority =
      priorityFilter === "tous" || ticket.priorite === priorityFilter;
    const matchescategorie =
      categorieFilter === "tous" || ticket.categorie === categorieFilter;
    const matchesType =
      typeFilter === "tous" || ticket.demandeur.type === typeFilter;
    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchescategorie &&
      matchesType
    );
  });

  const getStatusBadge = (statut: string) => {
    const baseClasses =
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (statut) {
      case "ouvert":
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`;
      case "en-cours":
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`;
      case "resolu":
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      case "ferme":
        return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200`;
      default:
        return baseClasses;
    }
  };

  const getPriorityBadge = (priorite: string) => {
    const baseClasses =
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (priorite) {
      case "urgente":
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200`;
      case "haute":
        return `${baseClasses} bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200`;
      case "moyenne":
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`;
      case "basse":
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      default:
        return baseClasses;
    }
  };

  const getStatusIcon = (statut: string) => {
    switch (statut) {
      case "ouvert":
        return <ClockIcon className="h-4 w-4" />;
      case "en-cours":
        return <ExclamationTriangleIcon className="h-4 w-4" />;
      case "resolu":
        return <CheckCircleIcon className="h-4 w-4" />;
      case "ferme":
        return <XCircleIcon className="h-4 w-4" />;
      default:
        return <ClockIcon className="h-4 w-4" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "boutique":
        return "🏪";
      case "client":
        return "👤";
      case "assistant":
        return "👨‍💼";
      default:
        return "❓";
    }
  };

  const handleAction = (ticket: TicketSupport, action: typeof modalType) => {
    setSelectedTicket(ticket);
    setModalType(action);
    if (action === "respond") {
      setResponseMessage("");
    }
    if (action === "assign") {
      setAssignTo(ticket.assigneA || "");
    }
    setShowModal(true);
  };

  const confirmAction = async () => {
    if (!selectedTicket) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    switch (modalType) {
      case "respond":
        if (responseMessage.trim()) {
          const newConversation = {
            id: Date.now().toString(),
            auteur: "support" as const,
            message: responseMessage,
            date: new Date().toLocaleString("fr-FR"),
            lu: true,
          };

          setTickets((prev) =>
            prev.map((t) =>
              t.id === selectedTicket.id
                ? {
                    ...t,
                    statut: "en-cours" as const,
                    derniereReponse: new Date().toISOString().split("T")[0],
                    conversation: [...t.conversation, newConversation],
                  }
                : t
            )
          );
        }
        break;
      case "assign":
        if (assignTo.trim()) {
          setTickets((prev) =>
            prev.map((t) =>
              t.id === selectedTicket.id ? { ...t, assigneA: assignTo } : t
            )
          );
        }
        break;
      case "close":
        setTickets((prev) =>
          prev.map((t) =>
            t.id === selectedTicket.id ? { ...t, statut: "resolu" as const } : t
          )
        );
        break;
      case "export":
        const csvContent =
          "data:text/csv;charset=utf-8," +
          "Numero,Demandeur,Email,Sujet,Statut,Priorite,Categorie,Date Creation,Assigne A\n" +
          tickets
            .map(
              (t) =>
                `${t.numeroTicket},"${t.demandeur.prenom} ${t.demandeur.nom}",${
                  t.demandeur.email
                },"${t.sujet}",${t.statut},${t.priorite},${t.categorie},${
                  t.dateCreation
                },${t.assigneA || "Non assigné"}`
            )
            .join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "support_tickets_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        break;
    }

    setIsLoading(false);
    setShowModal(false);
    setSelectedTicket(null);
  };

  const stats = {
    total: tickets.length,
    ouverts: tickets.filter((t) => t.statut === "ouvert").length,
    enCours: tickets.filter((t) => t.statut === "en-cours").length,
    resolus: tickets.filter((t) => t.statut === "resolu").length,
    urgents: tickets.filter(
      (t) => t.priorite === "urgente" || t.priorite === "haute"
    ).length,
  };

  const supportTeam = [
    "Support Marie",
    "Support Paul",
    "Support Sophie",
    "Support Technique",
  ];

  const renderModal = () => {
    if (!showModal || !selectedTicket) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {modalType === "view" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {selectedTicket.numeroTicket}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className={getStatusBadge(selectedTicket.statut)}>
                      {getStatusIcon(selectedTicket.statut)}
                      <span className="ml-1">{selectedTicket.statut}</span>
                    </span>
                    <span className={getPriorityBadge(selectedTicket.priorite)}>
                      {selectedTicket.priorite}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Informations ticket */}
                  <div className="lg:col-span-1 space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Informations demandeur
                      </h4>
                      <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg space-y-2">
                        <div className="flex items-center">
                          <span className="text-lg mr-2">
                            {getTypeIcon(selectedTicket.demandeur.type)}
                          </span>
                          <span className="text-sm text-gray-900 dark:text-white">
                            {selectedTicket.demandeur.prenom}{" "}
                            {selectedTicket.demandeur.nom}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <EnvelopeIcon className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-900 dark:text-white">
                            {selectedTicket.demandeur.email}
                          </span>
                        </div>
                        {selectedTicket.demandeur.telephone && (
                          <div className="flex items-center">
                            <PhoneIcon className="h-4 w-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900 dark:text-white">
                              {selectedTicket.demandeur.telephone}
                            </span>
                          </div>
                        )}
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Type: {selectedTicket.demandeur.type}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Détails du ticket
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">
                            Catégorie:
                          </span>
                          <span className="text-gray-900 dark:text-white">
                            {selectedTicket.categorie}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">
                            Créé le:
                          </span>
                          <span className="text-gray-900 dark:text-white">
                            {new Date(
                              selectedTicket.dateCreation
                            ).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                        {selectedTicket.assigneA && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Assigné à:
                            </span>
                            <span className="text-blue-600 dark:text-blue-400">
                              {selectedTicket.assigneA}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {selectedTicket.piecesJointes.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Pièces jointes
                        </h4>
                        <div className="space-y-1">
                          {selectedTicket.piecesJointes.map(
                            (fichier, index) => (
                              <div
                                key={index}
                                className="flex items-center text-sm text-blue-600 dark:text-blue-400 cursor-pointer hover:underline"
                              >
                                <PaperClipIcon className="h-4 w-4 mr-1" />
                                {fichier}
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Conversation */}
                  <div className="lg:col-span-2">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                      Conversation
                    </h4>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {selectedTicket.conversation.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${
                            message.auteur === "support"
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[80%] p-3 rounded-lg ${
                              message.auteur === "support"
                                ? "bg-blue-600 text-white"
                                : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                            }`}
                          >
                            <p className="text-sm">{message.message}</p>
                            <p
                              className={`text-xs mt-1 ${
                                message.auteur === "support"
                                  ? "text-blue-100"
                                  : "text-gray-500 dark:text-gray-400"
                              }`}
                            >
                              {message.date}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {modalType === "respond" && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Répondre à {selectedTicket.demandeur.prenom}{" "}
                  {selectedTicket.demandeur.nom}
                </h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>Sujet:</strong> {selectedTicket.sujet}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Votre réponse
                    </label>
                    <textarea
                      value={responseMessage}
                      onChange={(e) => setResponseMessage(e.target.value)}
                      rows={6}
                      placeholder="Tapez votre réponse..."
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      La réponse sera envoyée par email à{" "}
                      {selectedTicket.demandeur.email}
                    </p>
                  </div>
                </div>
              </>
            )}

            {modalType === "assign" && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Assigner le ticket
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Assigner à
                    </label>
                    <select
                      value={assignTo}
                      onChange={(e) => setAssignTo(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">
                        Sélectionner un membre de l'équipe
                      </option>
                      {supportTeam.map((member) => (
                        <option key={member} value={member}>
                          {member}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}

            {modalType === "export" && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Exporter les tickets de support
                </h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      L'export contiendra tous les tickets avec leurs
                      informations complètes.
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                      Données incluses :
                    </h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Numéro et demandeur du ticket</li>
                      <li>• Sujet et statut</li>
                      <li>• Priorité et catégorie</li>
                      <li>• Date de création</li>
                      <li>• Assignation actuelle</li>
                    </ul>
                  </div>
                </div>
              </>
            )}

            <div className="flex justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                {modalType === "view" ? "Fermer" : "Annuler"}
              </Button>
              {modalType === "view" && selectedTicket.statut !== "resolu" && (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setModalType("assign")}
                  >
                    Assigner
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setModalType("respond")}
                  >
                    Répondre
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handleAction(selectedTicket, "close")}
                  >
                    Marquer résolu
                  </Button>
                </>
              )}
              {modalType === "respond" && (
                <Button
                  variant="primary"
                  onClick={confirmAction}
                  isLoading={isLoading}
                  disabled={!responseMessage.trim()}
                >
                  Envoyer la réponse
                </Button>
              )}
              {modalType === "assign" && (
                <Button
                  variant="primary"
                  onClick={confirmAction}
                  isLoading={isLoading}
                  disabled={!assignTo.trim()}
                >
                  Assigner
                </Button>
              )}
              {modalType === "close" && (
                <Button
                  variant="secondary"
                  onClick={confirmAction}
                  isLoading={isLoading}
                >
                  Marquer comme résolu
                </Button>
              )}
              {modalType === "export" && (
                <Button
                  variant="primary"
                  onClick={confirmAction}
                  isLoading={isLoading}
                >
                  Télécharger l'export
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Support Plateforme
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Gestion centralisée du support pour toutes les boutiques et
          utilisateurs
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total tickets
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </p>
            </div>
            <ChatBubbleLeftRightIcon className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Ouverts
              </p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {stats.ouverts}
              </p>
            </div>
            <ClockIcon className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                En cours
              </p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                {stats.enCours}
              </p>
            </div>
            <ExclamationTriangleIcon className="h-8 w-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Résolus
              </p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {stats.resolus}
              </p>
            </div>
            <CheckCircleIcon className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Urgents
              </p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {stats.urgents}
              </p>
            </div>
            <ExclamationTriangleIcon className="h-8 w-8 text-red-500" />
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
                placeholder="Rechercher par numéro, demandeur ou sujet..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {/* <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setModalType("export");
                setShowModal(true);
              }}
            >
              <DocumentArrowDownIcon className="h-4 w-4 mr-2" />
              Exporter
            </Button> */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="tous">Tous les statuts</option>
              <option value="ouvert">Ouvert</option>
              <option value="en-cours">En cours</option>
              <option value="resolu">Résolu</option>
              <option value="ferme">Fermé</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="tous">Toutes priorités</option>
              <option value="urgente">Urgente</option>
              <option value="haute">Haute</option>
              <option value="moyenne">Moyenne</option>
              <option value="basse">Basse</option>
            </select>
            <select
              value={categorieFilter}
              onChange={(e) => setcategorieFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="tous">Toutes catégories</option>
              <option value="technique">Technique</option>
              <option value="commercial">Commercial</option>
              <option value="validation">Validation</option>
              <option value="formation">Formation</option>
              <option value="autre">Autre</option>
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="tous">Tous les types</option>
              <option value="boutique">Boutiques</option>
              <option value="client">Clients</option>
              <option value="assistant">Assistants</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tableau des tickets */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Ticket
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Demandeur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Sujet
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Priorité
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Assigné à
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredTickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {ticket.numeroTicket}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {ticket.categorie}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">
                        {getTypeIcon(ticket.demandeur.type)}
                      </span>
                      <div>
                        <div className="text-sm text-gray-900 dark:text-white">
                          {ticket.demandeur.prenom} {ticket.demandeur.nom}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {ticket.demandeur.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white line-clamp-2">
                      {ticket.sujet}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getStatusBadge(ticket.statut)}>
                      {getStatusIcon(ticket.statut)}
                      <span className="ml-1">{ticket.statut}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getPriorityBadge(ticket.priorite)}>
                      {ticket.priorite}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {ticket.assigneA || "Non assigné"}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAction(ticket, "view")}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Voir détails"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      {ticket.statut !== "resolu" &&
                        ticket.statut !== "ferme" && (
                          <>
                            <button
                              onClick={() => handleAction(ticket, "assign")}
                              className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                              title="Assigner"
                            >
                              <UserIcon className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleAction(ticket, "respond")}
                              className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                              title="Répondre"
                            >
                              <ArrowUturnLeftIcon className="h-4 w-4" />
                            </button>
                          </>
                        )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tickets urgents */}
      {stats.urgents > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Tickets urgents nécessitant une attention immédiate
            </h2>
          </div>
          <div className="space-y-3">
            {tickets
              .filter((t) => t.priorite === "urgente" || t.priorite === "haute")
              .slice(0, 3)
              .map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">
                      {getTypeIcon(ticket.demandeur.type)}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {ticket.numeroTicket} - {ticket.demandeur.prenom}{" "}
                        {ticket.demandeur.nom}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {ticket.sujet} • Priorité {ticket.priorite}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAction(ticket, "view")}
                  >
                    Traiter
                  </Button>
                </div>
              ))}
          </div>
        </div>
      )}

      {renderModal()}
    </div>
  );
};
