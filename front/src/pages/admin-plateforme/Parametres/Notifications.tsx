import React, { useState } from "react";
import { Button } from "../../../components/common/Button";
import {
  BellIcon,
  EnvelopeIcon,
  CogIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

export const Notifications: React.FC = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    internalNotifications: true,
    smtpSettings: {
      host: "smtp.gmail.com",
      port: 587,
      username: "noreply@plateforme.mg",
      password: "",
      encryption: "TLS",
    },
    emailTemplates: {
      shopApproved: {
        subject: "Votre boutique a été approuvée !",
        content:
          "Félicitations ! Votre boutique {{shopName}} a été approuvée et est maintenant visible sur notre plateforme.",
      },
      accountDeactivated: {
        subject: "Votre compte a été désactivé",
        content:
          "Votre compte {{userName}} a été temporairement désactivé. Contactez notre support pour plus d'informations.",
      },
      passwordReset: {
        subject: "Réinitialisation de votre mot de passe",
        content:
          "Cliquez sur ce lien pour réinitialiser votre mot de passe : {{resetLink}}",
      },
    },
    reminderIntervals: {
      inactivity: 30,
      expiredAds: 7,
      pendingValidation: 3,
    },
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<
    "save-confirm" | "reset" | "test-smtp"
  >("save-confirm");
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleSave = async () => {
    setModalType("save-confirm");
    setShowModal(true);
  };

  const confirmSave = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setShowModal(false);
  };

  const handleToggle = (field: string) => {
    setSettings((prev) => ({
      ...prev,
      [field]: !prev[field as keyof typeof prev],
    }));
  };

  const updateSmtpSetting = (field: string, value: string | number) => {
    setSettings((prev) => ({
      ...prev,
      smtpSettings: { ...prev.smtpSettings, [field]: value },
    }));
  };

  const updateEmailTemplate = (
    template: string,
    field: string,
    value: string
  ) => {
    setSettings((prev) => ({
      ...prev,
      emailTemplates: {
        ...prev.emailTemplates,
        [template]: {
          ...prev.emailTemplates[template as keyof typeof prev.emailTemplates],
          [field]: value,
        },
      },
    }));
  };

  const updateReminderInterval = (type: string, value: number) => {
    setSettings((prev) => ({
      ...prev,
      reminderIntervals: {
        ...prev.reminderIntervals,
        [type]: value,
      },
    }));
  };

  const handleTestSMTP = async () => {
    setModalType("test-smtp");
    setShowModal(true);
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setTestResult({
      success: true,
      message: `Connexion réussie au serveur ${settings.smtpSettings.host}:${settings.smtpSettings.port}`,
    });
    setIsLoading(false);
  };

  const handleReset = () => {
    setModalType("reset");
    setShowModal(true);
  };

  const confirmReset = () => {
    window.location.reload();
  };

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full mx-4">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {modalType === "save-confirm" && "Confirmer la sauvegarde"}
              {modalType === "reset" && "Réinitialiser les paramètres"}
              {modalType === "test-smtp" && "Test de connexion SMTP"}
            </h3>

            {modalType === "save-confirm" && (
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  Êtes-vous sûr de vouloir sauvegarder la configuration des
                  notifications ?
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <div className="flex items-center">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                    <p className="text-sm text-green-700 dark:text-green-300">
                      La configuration SMTP et les modèles d'email seront mis à
                      jour.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {modalType === "reset" && (
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  Êtes-vous sûr de vouloir annuler toutes les modifications non
                  sauvegardées ?
                </p>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex items-center">
                    <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mr-2" />
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      Toutes les modifications non sauvegardées seront perdues.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {modalType === "test-smtp" && (
              <div className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Test de connexion au serveur SMTP en cours...
                  </p>
                </div>
                {testResult && (
                  <div
                    className={`${
                      testResult.success
                        ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                        : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                    } border rounded-lg p-4`}
                  >
                    <div className="flex items-center">
                      {testResult.success ? (
                        <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                      ) : (
                        <XCircleIcon className="h-5 w-5 text-red-500 mr-2" />
                      )}
                      <p
                        className={`text-sm ${
                          testResult.success
                            ? "text-green-700 dark:text-green-300"
                            : "text-red-700 dark:text-red-300"
                        }`}
                      >
                        {testResult.message}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                {modalType === "test-smtp" ? "Fermer" : "Annuler"}
              </Button>
              {modalType !== "test-smtp" && (
                <Button
                  variant={modalType === "reset" ? "danger" : "primary"}
                  onClick={
                    modalType === "save-confirm" ? confirmSave : confirmReset
                  }
                  isLoading={isLoading}
                >
                  {modalType === "save-confirm"
                    ? "Sauvegarder"
                    : "Réinitialiser"}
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
          Paramètres de Notification
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Configuration des notifications email et internes
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Paramètres généraux */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <BellIcon className="h-5 w-5 text-blue-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Paramètres généraux
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Notifications par email
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Activer l'envoi d'emails automatiques
                </p>
              </div>
              <button
                onClick={() => handleToggle("emailNotifications")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.emailNotifications
                    ? "bg-blue-600"
                    : "bg-gray-200 dark:bg-gray-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.emailNotifications
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Notifications internes
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Afficher les notifications dans le tableau de bord
                </p>
              </div>
              <button
                onClick={() => handleToggle("internalNotifications")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.internalNotifications
                    ? "bg-blue-600"
                    : "bg-gray-200 dark:bg-gray-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.internalNotifications
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Configuration SMTP */}
        {/* <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <EnvelopeIcon className="h-5 w-5 text-emerald-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configuration SMTP
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Serveur SMTP
              </label>
              <input
                type="text"
                value={settings.smtpSettings.host}
                onChange={(e) => updateSmtpSetting('host', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Port
                </label>
                <input
                  type="number"
                  value={settings.smtpSettings.port}
                  onChange={(e) => updateSmtpSetting('port', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Chiffrement
                </label>
                <select
                  value={settings.smtpSettings.encryption}
                  onChange={(e) => updateSmtpSetting('encryption', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="TLS">TLS</option>
                  <option value="SSL">SSL</option>
                  <option value="None">Aucun</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nom d'utilisateur
              </label>
              <input
                type="email"
                value={settings.smtpSettings.username}
                onChange={(e) => updateSmtpSetting('username', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                value={settings.smtpSettings.password}
                onChange={(e) => updateSmtpSetting('password', e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <Button 
              variant="outline" 
              size="sm"
              onClick={handleTestSMTP}
            >
              Tester la connexion SMTP
            </Button>
          </div>
        </div> */}

        {/* Intervalles de rappel */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <ClockIcon className="h-5 w-5 text-purple-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Intervalles de rappel
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Inactivité (jours)
              </label>
              <input
                type="number"
                value={settings.reminderIntervals.inactivity}
                onChange={(e) =>
                  updateReminderInterval("inactivity", parseInt(e.target.value))
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Rappel après X jours d'inactivité
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Publicités expirées (jours)
              </label>
              <input
                type="number"
                value={settings.reminderIntervals.expiredAds}
                onChange={(e) =>
                  updateReminderInterval("expiredAds", parseInt(e.target.value))
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Rappel X jours avant expiration
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Validation en attente (jours)
              </label>
              <input
                type="number"
                value={settings.reminderIntervals.pendingValidation}
                onChange={(e) =>
                  updateReminderInterval(
                    "pendingValidation",
                    parseInt(e.target.value)
                  )
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Rappel après X jours sans validation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modèles d'email */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center space-x-2 mb-6">
          <CogIcon className="h-5 w-5 text-orange-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Modèles d'email
          </h2>
        </div>

        <div className="space-y-6">
          {Object.entries(settings.emailTemplates).map(([key, template]) => (
            <div
              key={key}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
            >
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                {key === "shopApproved" && "Boutique approuvée"}
                {key === "accountDeactivated" && "Compte désactivé"}
                {key === "passwordReset" && "Réinitialisation mot de passe"}
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Sujet
                  </label>
                  <input
                    type="text"
                    value={template.subject}
                    onChange={(e) =>
                      updateEmailTemplate(key, "subject", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Contenu
                  </label>
                  <textarea
                    value={template.content}
                    onChange={(e) =>
                      updateEmailTemplate(key, "content", e.target.value)
                    }
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Variables disponibles : {"{"}shopName{"}"}, {"{"}userName
                    {"}"}, {"{"}resetLink{"}"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline" onClick={handleReset}>
          Réinitialiser
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Sauvegarder les paramètres
        </Button>
      </div>

      {renderModal()}
    </div>
  );
};
