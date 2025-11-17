import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { CheckCircle, ArrowLeft, Loader2 } from "lucide-react";
import api from "../utils/api";

interface Produit {
  nom: string;
  quantite: number;
  prix: number;
}

interface SessionData {
  produits: Produit[];
  montantTotal: number;
  fraisLivraison: number;
  methodeLivraison?: string;
  codePromo?: string;
  notesClient?: string;
}

const SuccessPage: React.FC = () => {
  const [session, setSession] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    const fetchSession = async () => {
      try {
        if (!sessionId) throw new Error("Session ID manquant dans l’URL");
        const res = await api.get(`/stripe-session/${sessionId}`);
        setSession(res.data);
      } catch (err: any) {
        console.log(err);
        // setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Loader2 className="animate-spin w-8 h-8 text-blue-500" />
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 text-center px-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 max-w-md w-full">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Paiement réussi 🎉
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Merci pour votre paiement ! Votre transaction a été effectuée avec
          succès. Vous recevrez un e-mail de confirmation sous peu.
        </p>

        <button
          onClick={() => navigate("/")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          Retour à l’accueil
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;
