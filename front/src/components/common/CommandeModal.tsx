// import React from "react";
import { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../contexts/CartContext";

interface commandeProps {
  isOpen: boolean;
  onClose: () => void;
  produit: any;
}

const CommandeModal = ({ isOpen, onClose }: commandeProps) => {
  const [step, setStep] = useState(1);
  const { items, getTotalprix, createOrder } = useCart();

  const [livraison, setLivraison] = useState({
    adresse: "",
    ville: "",
    region: "",
    codePostal: "",
  });
  const [paiement, setPaiement] = useState({
    methode: "stripe",
    note: "",
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 3));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await createOrder({ livraison, paiement });
      onClose();
    } catch (error) {
      console.error("Erreur lors de la création de commande:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">📦 Informations de livraison</h2>
      <input
        type="text"
        placeholder="Adresse complète"
        className="w-full border rounded-xl p-2"
        value={livraison.adresse}
        onChange={(e) =>
          setLivraison({ ...livraison, adresse: e.target.value })
        }
      />
      <input
        type="text"
        placeholder="Ville"
        className="w-full border rounded-xl p-2"
        value={livraison.ville}
        onChange={(e) => setLivraison({ ...livraison, ville: e.target.value })}
      />
      <input
        type="text"
        placeholder="Région"
        className="w-full border rounded-xl p-2"
        value={livraison.region}
        onChange={(e) => setLivraison({ ...livraison, region: e.target.value })}
      />
      <input
        type="text"
        placeholder="Code postal"
        className="w-full border rounded-xl p-2"
        value={livraison.codePostal}
        onChange={(e) =>
          setLivraison({ ...livraison, codePostal: e.target.value })
        }
      />
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">🧾 Récapitulatif de commande</h2>
      <div className="border rounded-xl p-3 max-h-48 overflow-y-auto">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between border-b py-1">
            <span>{item.Produit.nom}</span>
            <span>
              {item.quantite} × {item.Produit.prix.toLocaleString()} Ar
            </span>
          </div>
        ))}
      </div>
      <div className="flex justify-between font-semibold">
        <span>Total :</span>
        <span>{getTotalprix().toLocaleString()} Ar</span>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">💳 Mode de paiement</h2>
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="paiement"
            value="stripe"
            checked={paiement.methode === "stripe"}
            onChange={(e) =>
              setPaiement({ ...paiement, methode: e.target.value })
            }
          />
          Stripe
        </label>
        {/* <label className="flex items-center gap-2">
          <input
            type="radio"
            name="paiement"
            value="mobile-money"
            checked={paiement.methode === "mobile-money"}
            onChange={(e) =>
              setPaiement({ ...paiement, methode: e.target.value })
            }
          />
          Paiement mobile (Mvola, Orange Money, Airtel Money)
        </label> */}
      </div>
      <textarea
        className="w-full border rounded-xl p-2"
        rows={3}
        placeholder="Note pour la commande (facultatif)"
        value={paiement.note}
        onChange={(e) => setPaiement({ ...paiement, note: e.target.value })}
      />
    </div>
  );

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-6 space-y-6"
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
        >
          {/* Step Indicator */}
          <div className="flex justify-between text-sm text-gray-600">
            <div className={step >= 1 ? "font-semibold text-blue-600" : ""}>
              Livraison
            </div>
            <div className={step >= 2 ? "font-semibold text-blue-600" : ""}>
              Récapitulatif
            </div>
            <div className={step === 3 ? "font-semibold text-blue-600" : ""}>
              Paiement
            </div>
          </div>

          {/* Step Content */}
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}

          {/* Buttons */}
          <div className="flex justify-between pt-4">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
            >
              Annuler
            </button>
            {step > 1 ? (
              <button
                onClick={handlePrev}
                className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
              >
                Précédent
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                onClick={handleNext}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
              >
                Suivant
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
              >
                {loading ? "Validation..." : "Confirmer la commande"}
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CommandeModal;
