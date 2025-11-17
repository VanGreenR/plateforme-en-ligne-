import { useState, useMemo } from "react";

export default function ProduitsList({ produits }) {
  const [filters] = useState({
    search: "",
    categorie: "",
    prixMin: 0,
    prixMax: 999999,
    rating: 0,
    boutique: null,
    sortBy: "popularity",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // nombre d'items par page

  // --- Filtrage + Tri ---
  const filteredProduits = useMemo(() => {
    return produits
      .filter((produit) => {
        const matchesSearch =
          produit.nom.toLowerCase().includes(filters.search.toLowerCase()) ||
          produit.description
            .toLowerCase()
            .includes(filters.search.toLowerCase()) ||
          produit.boutique.nom
            .toLowerCase()
            .includes(filters.search.toLowerCase());

        const matchescategorie =
          !filters.categorie || produit.categorie === filters.categorie;
        const matchesprix =
          Number(produit.prix) >= filters.prixMin &&
          Number(produit.prix) <= filters.prixMax;
        const matchesRating = (produit.rating || 0) >= filters.rating;
        const matchesBoutique =
          !filters.boutique || produit.boutique.id === filters.boutique;

        return (
          matchesSearch &&
          matchescategorie &&
          matchesprix &&
          matchesRating &&
          matchesBoutique
        );
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case "prix-asc":
            return Number(a.prix) - Number(b.prix);
          case "prix-desc":
            return Number(b.prix) - Number(a.prix);
          case "rating":
            return (b.rating || 0) - (a.rating || 0);
          case "newest":
            return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
          case "popularity":
          default:
            return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
        }
      });
  }, [produits, filters]);

  // --- Pagination ---
  const totalPages = Math.ceil(filteredProduits.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProduits = filteredProduits.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div>
      {/* Affichage des produits filtrés */}
      <div className="grid grid-cols-3 gap-4">
        {currentProduits.map((produit) => (
          <div key={produit.id} className="p-4 border rounded">
            <h2 className="font-bold">{produit.nom}</h2>
            <p>{produit.description}</p>
            <p className="text-sm text-gray-500">{produit.prix} €</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-12 flex justify-center">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          >
            Précédent
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "primary" : "outline"}
              size="sm"
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          ))}

          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          >
            Suivant
          </Button>
        </div>
      </div>
    </div>
  );
}
