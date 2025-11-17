export const formatDate = (date: Date | string): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("mg-MG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(dateObj);
};

export const formatDateTime = (date: Date | string): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("mg-MG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(dateObj);
};
export function tempsDepuis(dateString: string | undefined): string {
  if (!dateString) return new Date().toString();
  const date = new Date(dateString);
  const maintenant = new Date();
  const diffMs = maintenant.getTime() - date.getTime(); // différence en millisecondes

  const secondes = Math.floor(diffMs / 1000);
  const minutes = Math.floor(secondes / 60);
  const heures = Math.floor(minutes / 60);
  const jours = Math.floor(heures / 24);
  const mois = Math.floor(jours / 30);
  const annees = Math.floor(jours / 365);

  if (secondes < 60) return `il y a ${secondes} sec`;
  if (minutes < 60) return `il y a ${minutes} min`;
  if (heures < 24) return `il y a ${heures} h`;
  if (jours < 30) return `il y a ${jours} jour${jours > 1 ? "s" : ""}`;
  if (mois < 12) return `il y a ${mois} mois`;
  return `il y a ${annees} an${annees > 1 ? "s" : ""}`;
}
