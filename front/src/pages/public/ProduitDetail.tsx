import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useApp } from "../../contexts/AppContext";
import { useCart } from "../../contexts/CartContext";
// import { useClientAuth } from "../../contexts/ClientAuthContext";
import { Button } from "../../components/common/Button";
import { CommandeModal } from "../../components/client/CommandeModal";
import { formatMGA } from "../../utils/formatMoney";
import {
  StarIcon,
  HeartIcon,
  ShoppingCartIcon,
  ShareIcon,
  BuildingStorefrontIcon,
  TruckIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid";
import { useAuth } from "../../hooks/useAuth";
import { useAvis } from "../../hooks/useAvis";
function saveViewedProduct(productId: string | undefined) {
  if (!productId) {
    return;
  }
  const history = JSON.parse(localStorage.getItem("viewed_products") || "[]");
  const updated = [
    productId,
    ...history.filter((id: string) => id !== productId),
  ];
  localStorage.setItem("viewed_products", JSON.stringify(updated.slice(0, 10)));
}

export const ProduitDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const { produits } = useApp();
  const { avis, createAvis, moyenne_etoiles } = useAvis({ idProduit: id });
  const { addToCart } = useCart();
  const [createAvisVisible, setCreateAvisVisible] = useState(false);
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const [showCommandeModal, setShowCommandeModal] = useState(false);

  const produit = produits.find((p) => p.id === id);
  saveViewedProduct(id);
  if (!produit) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Produit non trouvé
          </h1>
          <Link to="/">
            <Button variant="primary">Retour à l'accueil</Button>
          </Link>
        </div>
      </div>
    );
  }

  const images = [produit.image, produit.image, produit.image]; // Mock multiple images

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) =>
      i < Math.floor(rating) ? (
        <StarSolidIcon key={i} className="h-5 w-5 text-yellow-400" />
      ) : (
        <StarIcon key={i} className="h-5 w-5 text-gray-300" />
      )
    );
  };

  const handleCommanderMaintenant = () => {
    if (!user) {
      alert("Veuillez vous connecter ou vous inscrire pour continuer");
      navigate("/client/login");
      return;
    }

    setShowCommandeModal(true);
  };
  const handleCreateAvis = async () => {
    try {
      if (!user) {
        alert("Veuillez vous connecter ou vous inscrire pour continuer");
        navigate("/client/login");
        return;
      }
      setCreateAvisVisible(true);
    } catch (error) {
      console.log(error);
    }
  };
  const handleAddToCart = async () => {
    try {
      if (!user) {
        alert("Veuillez vous connecter ou vous inscrire pour continuer");
        navigate("/client/login");
        return;
      }

      // Ajouter au panier avec la quantité sélectionnée
      for (let i = 0; i < quantity; i++) {
        await addToCart(produit.id, quantity);
      }
      alert(`${produit.nom} ajouté au panier ! Quantité: ${quantity}`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
          <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400">
            Accueil
          </Link>
          <span>/</span>
          <Link
            to="/produits"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            Produits
          </Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">{produit.nom}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white dark:bg-gray-800 rounded-xl overflow-hidden">
              <img
                src={images[selectedImage]}
                alt={produit.nom}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex space-x-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index
                      ? "border-blue-600"
                      : "border-gray-200 dark:border-gray-700"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${produit.nom} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Informations produit */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {produit.nom}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {renderStars(moyenne_etoiles)}
                  <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                    ({produit.reviewsCount} avis)
                  </span>
                </div>
                {produit.isNew && (
                  <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 px-2 py-1 text-xs font-semibold rounded">
                    Nouveau
                  </span>
                )}
              </div>
              <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                {formatMGA(produit.prix)}
              </p>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Description
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {produit.description}
              </p>
                    {
                                  produit.Promotions && produit.Promotions.length > 0 && 
                                <p>
                                  <span className="text-sm text-red-500 font-semibold">
                                    Promotion: {produit.Promotions[0].nom} -{" "}
                                    {produit.Promotions[0].type === "pourcentage" 
                                      ? `${produit.Promotions[0].valeur||10}% de réduction` 
                                      : produit.Promotions[0].type === "fixe" 
                                      ? `${formatMGA(produit.Promotions[0].valeur)} de réduction`
                                      : produit.Promotions[0].type === "livraison-gratuite"
                                      ? "Livraison gratuite"
                                      : produit.Promotions[0].type === "2pour1"
                                      ? "Offre 2 pour 1"
                                      : produit.Promotions[0].type === "code-promo"
                                      ? `Code promo: ${produit.Promotions[0].codePromo}`
                                      : "Groupe"}
                                  </span>
                                  </p>}
              
            </div>

            {/* Boutique */}
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <BuildingStorefrontIcon className="h-8 w-8 text-gray-600 dark:text-gray-400" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {produit.boutique.nom}
                    </h4>
                    <div className="flex items-center space-x-1">
                      {renderStars(produit.boutique.rating)}
                      {produit.boutique.isVerified && (
                        <ShieldCheckIcon className="h-4 w-4 text-green-500 ml-2" />
                      )}
                    </div>
                  </div>
                </div>
                <Link to={`/boutique/${produit.boutique.id}`}>
                  <Button variant="outline" size="sm">
                    Voir la boutique
                  </Button>
                </Link>
              </div>
            </div>

            {/* Quantité et actions */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Quantité :
                </label>
                <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-gray-900 dark:text-white border-x border-gray-300 dark:border-gray-600">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  onClick={handleAddToCart}
                >
                  <ShoppingCartIcon className="h-5 w-5 mr-2" />
                  Ajouter au panier
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    if (!user) {
                      alert(
                        "Veuillez vous connecter ou vous inscrire pour continuer"
                      );
                      navigate("/client/login");
                      return;
                    }
                    alert("Produit ajouté aux favoris !");
                  }}
                >
                  <HeartIcon className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: produit.nom,
                        text: produit.description,
                        url: window.location.href,
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Lien copié dans le presse-papiers !");
                    }
                  }}
                >
                  <ShareIcon className="h-5 w-5" />
                </Button>
              </div>

              <Button
                variant="secondary"
                size="lg"
                onClick={handleCommanderMaintenant}
                className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                Commander maintenant
              </Button>
            </div>

            {/* Informations livraison */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <TruckIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="font-medium text-blue-900 dark:text-blue-100">
                  Livraison disponible
                </span>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Livraison gratuite pour les commandes supérieures à 50 000 MGA
              </p>
            </div>
          </div>
        </div>

        {/* <div className="flex w-full flex-col pt-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Avis sur le produit
          </h2>
          <button onClick={handleCreateAvis}>Creer avis</button>
          {avis.length === 0 && (
            <p>Aucun avis pour le moment! Donnez la votre</p>
          )}

          {avis.map((value) => (
            <div key={value.id} className="flex flex-col gap-2">
              <div className="flex flex-row gap-2">
                <img src={value.user_avis?.avatar} />
                <div>{value.user_avis?.email}</div>
              </div>
              <div>{value.contenu}</div>
            </div>
          ))}
        </div> */}

        <div className="flex w-full flex-col pt-4 p-2">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Avis sur le produit
            </h2>
            <button
              onClick={handleCreateAvis}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              Créer un avis
            </button>
          </div>

          {avis.length === 0 && (
            <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">
                Aucun avis pour le moment ! Donnez le vôtre
              </p>
            </div>
          )}

          <div className="space-y-4">
            {avis.map((value) => (
              <div
                key={value.id}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={value.user_avis?.avatar}
                    alt="Avatar"
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="font-medium text-gray-900 dark:text-white">
                    {value.user_avis?.email}
                  </div>
                </div>
                <div className="text-gray-700 dark:text-gray-300">
                  {value.contenu}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Produits similaires */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Produits similaires
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {produits.slice(0, 4).map((similarProduct) => (
              <Link
                key={similarProduct.id}
                to={`/produit/${similarProduct.id}`}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow group"
              >
                <img
                  src={similarProduct.image}
                  alt={similarProduct.nom}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {similarProduct.nom}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {formatMGA(similarProduct.prix)}
                    </span>
                    <div className="flex items-center space-x-1">
                      {renderStars(similarProduct.rating)}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Modal de commande */}
      {user && (
        <CommandeModal
          isOpen={showCommandeModal}
          onClose={() => setShowCommandeModal(false)}
          produit={produit}
          quantity={quantity}
        />
      )}
      {createAvisVisible && (
        <AvisModal
          createAvis={createAvis}
          isOpen={createAvisVisible}
          onClose={() => setCreateAvisVisible(false)}
        />
      )}
    </div>
  );
};
interface AvisModalProps {
  isOpen: boolean;
  onClose: () => void;
  createAvis: (contenu: string, etoiles: number) => void;
}
function AvisModal({ isOpen, onClose, createAvis }: AvisModalProps) {
  const [loading, setLoading] = useState(false);
  const [contenu, setcontenu] = useState("");
  const [etoiles, setetoiles] = useState(1);
  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) =>
      i < Math.floor(rating) ? (
        <StarSolidIcon
          onClick={() => setetoiles(i + 1)}
          key={i}
          className="h-5 w-5 text-yellow-400"
        />
      ) : (
        <StarIcon
          onClick={() => setetoiles(i + 1)}
          key={i}
          className="h-5 w-5 text-gray-300"
        />
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createAvis(contenu, etoiles);
      alert("Avis envoyé avec succès !");
      setcontenu("");
      onClose();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'envoi");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex justify-center items-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded shadow-md w-96"
        onClick={(e) => e.stopPropagation()} // éviter de fermer en cliquant à l'intérieur
      >
        <h2 className="text-lg font-bold mb-4">Donner l'avis sur le produit</h2>
        <form onSubmit={handleSubmit} className="flex gap-2 flex-col">
          <div className="flex flex-row">{renderStars(etoiles)}</div>
          <textarea
            className="w-full border rounded p-2 mb-4"
            rows={5}
            placeholder="Votre message..."
            value={contenu}
            onChange={(e) => setcontenu(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
            disabled={loading}
          >
            {loading ? "Envoi..." : "Envoyer"}
          </button>
        </form>
      </div>
    </div>
  );
}
