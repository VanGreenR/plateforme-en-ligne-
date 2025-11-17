import React from "react";
import { XCircle,  Home } from "lucide-react";
import { Link } from "react-router-dom";

const PaymentCanceled: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        
        {/* Icône */}
        <div className="flex justify-center mb-6">
          <XCircle className="text-red-500" size={80} />
        </div>

        {/* Titre */}
        <h1 className="text-2xl font-bold text-gray-800 mb-3">
          Paiement annulé
        </h1>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed">
          Votre transaction n’a pas été finalisée.  
          
        </p>

        {/* Boutons */}
        <div className="mt-8 space-y-3">
          <Link
            to="/"
            className="w-full flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg transition-all font-medium"
          >
            <Home className="mr-2" size={18} />
            Retour à l’accueil
          </Link>
        </div>

      </div>
    </div>
  );
};

export default PaymentCanceled;
