import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../utils/api";

export default function SuccessPage() {
  const [params] = useSearchParams();

  useEffect(() => {
    const registerOrder = async () => {
      const sessionId = params.get("session_id");
      if (!sessionId) return;

      try {
        // 🔹 Récupère la session Stripe pour lire metadata
        const res = await api.get(`/stripe-session/${sessionId}`);
        const data = res.data;

        // 🔹 Crée la commande dans ta base avec les infos Stripe
        await api.post("/api/commande/create-commande", {
          produits: data.produits,
          montantTotal: data.montantTotal,
          fraisLivraison: data.fraisLivraison,
          methodePaiement: "stripe",
          methodeLivraison: data.methodeLivraison,
          notesClient: data.notesClient,
        });

        console.log("✅ Commande enregistrée après paiement réussi !");
      } catch (err) {
        console.error("Erreur enregistrement commande:", err);
      }
    };

    registerOrder();
  }, []);

  return (
    <div className="text-center p-10">
      <h1 className="text-2xl font-bold text-green-600">Paiement réussi 🎉</h1>
      <p>Votre commande a été enregistrée avec succès.</p>
    </div>
  );
}
