import { useState, useEffect, useCallback } from "react";
import api from "../utils/api";

export interface SEO {
  metaTitre: string;
  metaDescription: string;
}

export interface Page {
  id: string;
  titre: string;
  slug: string;
  type: "page-statique" | "blog";
  contenu: string;
  statut: "brouillon" | "publie";
  vues: number;
  langue: string;
  seo: SEO;
  dateCreation: string;
  derniereModification: string;
}

export const usePages = () => {
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // --- Fetch all pages ---
  const fetchPages = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<Page[]>("/api/pages");
      setPages(response.data);
    } catch (err: any) {
      console.error("Erreur récupération pages :", err);
      setError(
        err?.response?.data?.message ||
          "Erreur lors de la récupération des pages"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // --- Create new page ---
  const createPage = async (data: Partial<Page>) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post<Page>("/api/pages", data);
      setPages((prev) => [...prev, response.data]);
    } catch (err: any) {
      console.error("Erreur création page :", err);
      setError(
        err?.response?.data?.message || "Erreur lors de la création de la page"
      );
    } finally {
      setLoading(false);
    }
  };

  // --- Update page ---
  const updatePage = async (id: string, data: Partial<Page>) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.put<Page>(`/api/pages/${id}`, data);
      setPages((prev) => prev.map((p) => (p.id === id ? response.data : p)));
    } catch (err: any) {
      console.error("Erreur mise à jour page :", err);
      setError(
        err?.response?.data?.message ||
          "Erreur lors de la mise à jour de la page"
      );
    } finally {
      setLoading(false);
    }
  };

  // --- Delete page ---
  const deletePage = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await api.delete(`/api/pages/${id}`);
      setPages((prev) => prev.filter((p) => p.id !== id));
    } catch (err: any) {
      console.error("Erreur suppression page :", err);
      setError(
        err?.response?.data?.message ||
          "Erreur lors de la suppression de la page"
      );
    } finally {
      setLoading(false);
    }
  };

  // --- Fetch au premier rendu ---
  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  return {
    pages,
    loading,
    setPages,
    error,
    fetchPages,
    createPage,
    updatePage,
    deletePage,
  };
};
