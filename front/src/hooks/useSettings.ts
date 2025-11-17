import { useEffect, useState } from "react";
import api from "../utils/api";

export interface FooterLink {
  name: string;
  url: string;
}

export interface Settings {
  platformName: string;
  logo: string;
  favicon: string;
  defaultLanguage: string;
  timezone: string;
  dateFormat: string;
  timeFormat: string;
  itemsPerPage: number;
  defaultCurrency: string;
  footerText: string;
  footerLinks: FooterLink[];
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Charger les settings
  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      try {
        const response = await api.get("/api/settings");
        setSettings(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des settings :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // Mettre à jour les settings
  const updateSettings = async (newSettings: Partial<Settings> | null) => {
    if (!settings) return;
    try {
      const response = await api.put("/api/settings", newSettings);
      setSettings(response.data); // mettre à jour localement
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la mise à jour des settings :", error);
      throw error;
    }
  };

  // Gestion des footerLinks
  const addFooterLink = () => {
    setSettings((prev) =>
      prev
        ? {
            ...prev,
            footerLinks: [...(prev.footerLinks || []), { name: "", url: "" }],
          }
        : prev
    );
  };

  const updateFooterLink = (
    index: number,
    field: "name" | "url",
    value: string
  ) => {
    setSettings((prev) =>
      prev
        ? {
            ...prev,
            footerLinks: (prev.footerLinks || []).map((link, i) =>
              i === index ? { ...link, [field]: value } : link
            ),
          }
        : prev
    );
  };

  const removeFooterLink = (index: number) => {
    setSettings((prev) =>
      prev
        ? {
            ...prev,
            footerLinks: (prev.footerLinks || []).filter((_, i) => i !== index),
          }
        : prev
    );
  };

  return {
    settings,
    loading,
    setSettings,
    updateSettings,
    addFooterLink,
    updateFooterLink,
    removeFooterLink,
  };
}
