import { Historique } from "../../types/administration/produit";
import { formatDateTime } from "../../utils/formatDate";

interface Props {
  titre?: String;
  historiques: Historique[];
}

export default function HistoriqueMouvement({
  titre = "Mouvements récents",
  historiques,
}: Props) {
  // petite fonction pour donner une couleur selon l'action
  const getColor = (action: string) => {
    if (action.toLowerCase().includes("réassort")) return "bg-green-500";
    if (action.toLowerCase().includes("vente")) return "bg-red-500";
    if (action.toLowerCase().includes("ajout")) return "bg-blue-500";
    return "bg-gray-400";
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {titre}
      </h2>

      <div className="space-y-3">
        {historiques.map((histo, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div
              className={`w-2 h-2 rounded-full mt-2 ${getColor(histo.action)}`}
            ></div>
            <div>
              <p className="text-sm text-gray-900 dark:text-white">
                {histo.action}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {formatDateTime(new Date(histo.date))}{" "}
                {histo.utilisateur ? `par ${histo.utilisateur}` : ""}
                {histo.commentaire ? ` (${histo.commentaire})` : ""}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
