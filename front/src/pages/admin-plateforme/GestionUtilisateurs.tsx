import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  PowerIcon,
  DocumentArrowDownIcon,
  KeyIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import { Button } from "../../components/common/Button";
import { User } from "../../types/administration/user";
import { useUsers } from "../../hooks/useUsers";
// import { useRoles } from "../../hooks/useRoles";

export const GestionUtilisateurs: React.FC = () => {
  const { utilisateurs, setUtilisateurs, createUser, updateUser, deleteUser } =
    useUsers();
  // const { roles } = useRoles();
  const [searchTerm, setSearchTerm] = useState("");
  // const [roleFilter, setRoleFilter] = useState<string>("tous");
  const [statusFilter, setStatusFilter] = useState<string>("tous");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<
    | "view"
    | "edit"
    | "delete"
    | "activate"
    | "deactivate"
    | "reset-password"
    | "add"
    | "export"
  >("view");
  // const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [formData, setFormData] = useState<Partial<User>>({
    name: "",
    email: "",
    firstName: "",
    telephone: "",
    password: "",
    role_id: 1, // lier à Role.id
    role: undefined, // si tu veux inclure l'objet complet
    adresse: "",
    statut: "actif", // valeur par défaut
    avatar: "",
  });

  const filteredUtilisateurs = utilisateurs.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      //  user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    // const matchesRole = roleFilter === "tous" || user?.role?.nom === roleFilter;
    const matchesStatus =
      statusFilter === "tous" || user.statut === statusFilter;
    return matchesSearch && matchesStatus; //&& matchesRole
  });

  const getStatusBadge = (statut: string) => {
    const baseClasses =
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (statut) {
      case "actif":
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      case "inactif":
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200`;
      default:
        return baseClasses;
    }
  };

  const getRoleBadge = (role: string) => {
    const baseClasses =
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (role) {
      case "assistant":
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`;
      case "moderateur":
        return `${baseClasses} bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200`;
      case "support":
        return `${baseClasses} bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200`;
      default:
        return baseClasses;
    }
  };

  const handleAction = (user: User | null, action: typeof modalType) => {
    setSelectedUser(user);
    setModalType(action);
    if (action === "edit" && user) {
      setFormData({
        name: user.name,
        firstName: user.firstName,
        email: user.email,
        adresse: user.adresse,
        avatar: user.avatar,
        id: user.id,
        statut: user.statut,
        telephone: user.telephone,
        role_id: 1,
        password: user.password,
      });
    } else if (action === "add") {
      setFormData({
        name: "",
        firstName: "",
        email: "",
        // role_id: undefined,
        password: "",
      });
    }
    setShowModal(true);
  };

  // Gestion du hash pour focus sur ajout d'utilisateur
  React.useEffect(() => {
    if (window.location.hash === "#add-user") {
      handleAction(null, "add");
      window.location.hash = "";
    }
  }, []);

  const confirmAction = async () => {
    if (!selectedUser && modalType !== "add") return;

    setIsLoading(true);

    switch (modalType) {
      case "activate":
        setUtilisateurs((prev) =>
          prev.map((u) =>
            u.id === selectedUser!.id ? { ...u, statut: "actif" as const } : u
          )
        );
        break;
      case "deactivate":
        setUtilisateurs((prev) =>
          prev.map((u) =>
            u.id === selectedUser!.id ? { ...u, statut: "inactif" as const } : u
          )
        );
        break;
      case "delete":
        if (selectedUser && selectedUser.id) await deleteUser(selectedUser?.id);

        break;
      case "reset-password":
        // Le nouveau mot de passe est déjà généré dans newPassword
        break;
      case "add":
        await createUser(formData);
        break;
      case "edit":
        if (formData.id) await updateUser(formData, formData.id);
        // setUtilisateurs(prev => prev.map(u =>
        //   u.id === selectedUser!.id ? {
        //     ...u,
        //     name: formData.name,
        //     firstName: formData.firstName,
        //     email: formData.email,
        //     role: formData.role,
        //     droitsAcces: formData.droitsAcces
        //   } : u
        // ));
        break;
      case "export":
        // const csvContent = "data:text/csv;charset=utf-8," +
        //   "ID,Nom,Prenom,Email,Role,Statut,Date Creation\n" +
        //   utilisateurs.map(u => `${u.id},${u.name},${u.firstName},${u.email},${u.role},${u.statut},${u.dateCreation}`).join("\n");
        // const encodedUri = encodeURI(csvContent);
        // const link = document.createElement("a");
        // link.setAttribute("href", encodedUri);
        // link.setAttribute("download", "utilisateurs_export.csv");
        // document.body.appendChild(link);
        // link.click();
        // document.body.removeChild(link);
        break;
    }

    setIsLoading(false);
    setShowModal(false);
    setSelectedUser(null);
  };

  const generatePassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewPassword(password);
  };

  // const stats = {
  //   total: utilisateurs.length,
  //   actifs: utilisateurs.filter(u => u.statut === 'actif').length,
  //   assistants: utilisateurs.filter(u => u.role === 'assistant').length,
  //   moderateurs: utilisateurs.filter(u => u.role === 'moderateur').length,
  //   support: utilisateurs.filter(u => u.role === 'support').length
  // };

  // const droitsDisponibles = [
  //   "gestion-boutiques",
  //   "gestion-utilisateurs",
  //   "moderation",
  //   "support",
  //   "publicites",
  //   "parametres",
  // ];

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {modalType === "view" && selectedUser && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Détails de l'utilisateur
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Nom complet
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedUser.name}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {selectedUser.email}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Rôle
                      </label>
                      <span
                        className={getRoleBadge(selectedUser.role?.nom || "")}
                      >
                        {selectedUser.role?.nom}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Statut
                      </label>
                      <span className={getStatusBadge(selectedUser.statut)}>
                        {selectedUser.statut}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Droits d'accès
                    </label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {/* {selectedUser.droitsAcces.map(droit => (
                        <span key={droit} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                          {droit}
                        </span>
                      ))} */}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Date de création
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {new Date(selectedUser.created_at).toLocaleDateString(
                          "fr-FR"
                        )}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Dernière activité
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {new Date(selectedUser.updated_at).toLocaleDateString(
                          "fr-FR"
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {modalType === "reset-password" && selectedUser && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Réinitialiser le mot de passe
                </h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>Utilisateur :</strong> {selectedUser.name}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>Email :</strong> {selectedUser.email}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nouveau mot de passe
                    </label>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Nouveau mot de passe"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={generatePassword}
                      >
                        Générer
                      </Button>
                    </div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                    <div className="flex items-center">
                      <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mr-2" />
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        L'utilisateur devra changer ce mot de passe lors de sa
                        prochaine connexion.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {modalType === "export" && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Exporter la liste des utilisateurs
                </h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      L'export contiendra tous les utilisateurs avec leurs
                      informations de base (sans mots de passe).
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                      Données incluses :
                    </h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• ID utilisateur</li>
                      <li>• Nom et prénom</li>
                      <li>• Adresse email</li>
                      <li>• Rôle et statut</li>
                      <li>• Date de création</li>
                    </ul>
                  </div>
                </div>
              </>
            )}

            {(modalType === "add" || modalType === "edit") && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {modalType === "add"
                    ? "Ajouter un utilisateur"
                    : "Modifier l'utilisateur"}
                </h3>

                <div className="space-y-4">
                  {/* Nom et Prénom */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Nom *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            firstName: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>

                  {/* Téléphone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      value={formData.telephone}
                      onChange={(e) =>
                        setFormData({ ...formData, telephone: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>

                  {/* Adresse */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Adresse
                    </label>
                    <input
                      type="text"
                      value={formData.adresse}
                      onChange={(e) =>
                        setFormData({ ...formData, adresse: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>

                  {/* Rôle
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Rôle *
                    </label>
                    <select
                      value={formData.role_id ?? ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          role_id: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value={""}> Sélectionner un rôle </option>
                      {roles.map((value) => (
                        <option key={value.id} value={value.id}>
                          {value.nom}
                        </option>
                      ))}
                    </select>
                  </div>
                   */}

                  {/* Statut */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Statut
                    </label>
                    <select
                      value={formData.statut}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          statut: e.target.value as "actif" | "inactif",
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="actif">Actif</option>
                      <option value="inactif">Inactif</option>
                    </select>
                  </div>

                  {/* Avatar */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Avatar (URL)
                    </label>
                    <input
                      type="text"
                      value={formData.avatar}
                      onChange={(e) =>
                        setFormData({ ...formData, avatar: e.target.value })
                      }
                      placeholder="https://exemple.com/avatar.png"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>

                  {/* Mot de passe uniquement si ajout */}
                  {modalType === "add" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Mot de passe *
                      </label>
                      <input
                        type="password"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  )}
                </div>
              </>
            )}
            {(modalType === "activate" || modalType === "deactivate") &&
              selectedUser && (
                <>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Confirmation
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Êtes-vous sûr de vouloir{" "}
                    {modalType === "activate" ? "activer" : "désactiver"} le
                    compte de "{selectedUser.firstName} {selectedUser.name}" ?
                  </p>
                </>
              )}

            {modalType === "reset-password" && selectedUser && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Réinitialisation du mot de passe
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Un nouveau mot de passe sera généré et envoyé à l'adresse
                  email de "{selectedUser.firstName} {selectedUser.name}".
                </p>
              </>
            )}

            {modalType === "delete" && selectedUser && (
              <>
                <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-4">
                  Suppression définitive
                </h3>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                  <div className="flex items-center">
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-500 mr-2" />
                    <p className="text-red-700 dark:text-red-400">
                      Cette action est irréversible. L'utilisateur "
                      {selectedUser.firstName} {selectedUser.name}" sera
                      définitivement supprimé.
                    </p>
                  </div>
                </div>
              </>
            )}

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                Annuler
              </Button>
              {modalType !== "view" && (
                <Button
                  variant={modalType === "delete" ? "danger" : "primary"}
                  onClick={confirmAction}
                  isLoading={isLoading}
                  disabled={
                    ((modalType === "add" || modalType === "edit") &&
                      (!formData.name ||
                        !formData.firstName ||
                        !formData.email)) ||
                    (modalType === "reset-password" && !newPassword)
                  }
                >
                  {modalType === "add" && "Créer l'utilisateur"}
                  {modalType === "edit" && "Sauvegarder"}
                  {modalType === "delete" && "Supprimer"}
                  {modalType === "activate" && "Activer"}
                  {modalType === "deactivate" && "Désactiver"}
                  {modalType === "reset-password" && "Réinitialiser"}
                  {modalType === "export" && "Télécharger"}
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gestion des Utilisateurs Assistants
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gérez les assistants, modérateurs et équipe support
          </p>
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
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleAction(null, "add")}
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Nouvel utilisateur
          </Button>
        </div>
      </div>

      {/* Statistiques */}
      {/* <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total utilisateurs
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </p>
            </div>
            <UserIcon className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Actifs
              </p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {stats.actifs}
              </p>
            </div>
            <CheckCircleIcon className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Assistants
              </p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {stats.assistants}
              </p>
            </div>
            <UserIcon className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Modérateurs
              </p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {stats.moderateurs}
              </p>
            </div>
            <ShieldCheckIcon className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Support
              </p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {stats.support}
              </p>
            </div>
            <UserIcon className="h-8 w-8 text-emerald-500" />
          </div>
        </div>
      </div> */}

      {/* Recherche et filtres */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par name ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {/* <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="tous">Tous les rôles</option>
              {roles.map((value) => (
                <option key={value.id} value={value.nom}>
                  {value.nom}
                </option>
              ))}
            </select> */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="tous">Tous les statuts</option>
              <option value="actif">Actif</option>
              <option value="inactif">Inactif</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tableau des utilisateurs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Rôle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Dernière activité
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUtilisateurs.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {user.firstName} {user.name}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        ID: {user.id}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                    {user.email}
                  </td>
                  <td className="px-6 py-4">
                    <span className={getRoleBadge(user.role?.nom || "")}>
                      {user.role?.nom}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getStatusBadge(user.statut)}>
                      {user.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {new Date(user.updated_at).toLocaleDateString("fr-FR")}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAction(user, "view")}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Voir détails"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction(user, "edit")}
                        className="text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                        title="Modifier"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction(user, "reset-password")}
                        className="text-yellow-600 hover:text-yellow-700 dark:text-yellow-400 dark:hover:text-yellow-300"
                        title="Réinitialiser mot de passe"
                      >
                        <KeyIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() =>
                          handleAction(
                            user,
                            user.statut === "actif" ? "deactivate" : "activate"
                          )
                        }
                        className={`${
                          user.statut === "actif"
                            ? "text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                            : "text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                        }`}
                        title={
                          user.statut === "actif" ? "Désactiver" : "Activer"
                        }
                      >
                        <PowerIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction(user, "delete")}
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

      {/* Journal d'activités */}
      {/* <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Journal d'activités récentes
        </h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm text-gray-900 dark:text-white">
                Assistant Paul Rakoto a validé la boutique "Épicerie Moderne"
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Il y a 1 heure
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm text-gray-900 dark:text-white">
                Modérateur Sophie Andry a modéré un contenu signalé
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Il y a 3 heures
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm text-gray-900 dark:text-white">
                Nouvel utilisateur support Marie Rabe ajouté
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Hier à 16:45
              </p>
            </div>
          </div>
        </div>
      </div> */}

      {renderModal()}
    </div>
  );
};
