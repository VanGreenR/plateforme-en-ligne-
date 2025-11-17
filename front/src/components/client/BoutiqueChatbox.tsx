import React, { useState, useRef, useEffect } from "react";
import { useClientAuth } from "../../contexts/ClientAuthContext";
import {
  ChatBubbleLeftRightIcon,
  XMarkIcon,
  PaperAirplaneIcon,
  UserIcon,
  BuildingStorefrontIcon,
} from "@heroicons/react/24/outline";
// import { Button } from '../common/Button';

interface Message {
  id: string;
  text: string;
  sender: "visitor" | "boutique";
  timestamp: Date;
  senderName: string;
}

interface BoutiqueChatboxProps {
  boutiqueId: string;
  boutiqueName: string;
}

export const BoutiqueChatbox: React.FC<BoutiqueChatboxProps> = ({
  boutiqueId,
  boutiqueName,
}) => {
  const { visitor } = useClientAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    if (!visitor) return [];

    const saved = localStorage.getItem(`chat-${boutiqueId}`);
    if (saved) {
      const parsedMessages = JSON.parse(saved);
      return parsedMessages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    }

    return [
      {
        id: "1",
        text: `Bonjour ! Bienvenue chez ${boutiqueName}. Comment puis-je vous aider aujourd'hui ?`,
        sender: "boutique",
        timestamp: new Date(),
        senderName: boutiqueName,
      },
    ];
  });

  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Sauvegarder les messages dans localStorage
  useEffect(() => {
    if (visitor && messages.length > 0) {
      localStorage.setItem(`chat-${boutiqueId}`, JSON.stringify(messages));
    }
  }, [messages, boutiqueId, visitor]);

  const getBoutiqueResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    // Réponses contextuelles pour la boutique
    if (
      message.includes("bonjour") ||
      message.includes("salut") ||
      message.includes("hello")
    ) {
      return `Bonjour ${
        visitor?.name || "cher client"
      } ! Merci de votre intérêt pour ${boutiqueName}. Comment puis-je vous aider aujourd'hui ?`;
    }

    if (message.includes("produit") || message.includes("article")) {
      return `Nous avons une large gamme de produits chez ${boutiqueName}. Vous pouvez parcourir notre catalogue ou me dire ce que vous recherchez spécifiquement !`;
    }

    if (
      message.includes("prix") ||
      message.includes("coût") ||
      message.includes("tarif")
    ) {
      return "Nos prix sont très compétitifs ! Pour connaître le prix exact d'un produit, vous pouvez consulter sa fiche détaillée ou me demander directement.";
    }

    if (message.includes("livraison") || message.includes("livrer")) {
      return "Nous proposons plusieurs options de livraison : livraison à domicile, point relais ou retrait en boutique. Les délais varient selon votre localisation.";
    }

    if (message.includes("paiement") || message.includes("payer")) {
      return "Nous acceptons Mobile Money (Airtel, MVola, Orange), virement bancaire et PayPal. Tous les paiements sont sécurisés et en ligne uniquement.";
    }

    if (message.includes("stock") || message.includes("disponible")) {
      return "Pour vérifier la disponibilité d'un produit, consultez sa fiche ou demandez-moi directement. Je peux vérifier notre stock en temps réel.";
    }

    if (message.includes("commande") || message.includes("commander")) {
      return "Pour passer commande, ajoutez vos produits au panier puis suivez le processus de commande. Je peux vous accompagner si vous avez des questions !";
    }

    if (message.includes("merci") || message.includes("remercie")) {
      return `Je vous en prie ! C'est un plaisir de vous aider. N'hésitez pas si vous avez d'autres questions sur ${boutiqueName}.`;
    }

    if (
      message.includes("au revoir") ||
      message.includes("bye") ||
      message.includes("à bientôt")
    ) {
      return `Au revoir ${
        visitor?.name || "cher client"
      } ! Merci de votre visite chez ${boutiqueName}. À bientôt !`;
    }

    // Réponse par défaut
    return `Merci pour votre message ! Un membre de l'équipe ${boutiqueName} vous répondra bientôt. En attendant, n'hésitez pas à parcourir nos produits ou à me poser d'autres questions.`;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !visitor) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: "visitor",
      timestamp: new Date(),
      senderName: visitor.name,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulation de réponse de la boutique
    setTimeout(() => {
      const boutiqueResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBoutiqueResponse(inputMessage),
        sender: "boutique",
        timestamp: new Date(),
        senderName: boutiqueName,
      };

      setMessages((prev) => [...prev, boutiqueResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleChatClick = () => {
    if (!visitor) {
      alert("Veuillez vous connecter ou vous inscrire pour continuer");
      window.location.href = "/client/login";
      return;
    }
    setIsOpen(true);
  };

  return (
    <>
      {/* Bouton flottant */}
      {!isOpen && (
        <button
          onClick={() => {
            if (!visitor) {
              alert("Veuillez vous connecter ou vous inscrire pour continuer");
              window.location.href = "/client/login";
              return;
            }
            handleChatClick();
          }}
          className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50 bg-emerald-600 hover:bg-emerald-700 text-white`}
          title={
            visitor
              ? `Discuter avec ${boutiqueName}`
              : "Connexion requise pour le chat"
          }
        >
          <ChatBubbleLeftRightIcon className="h-6 w-6" />
        </button>
      )}

      {/* Fenêtre de chat */}
      {isOpen && visitor && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-emerald-600 text-white rounded-t-xl">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                <BuildingStorefrontIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">{boutiqueName}</h3>
                <p className="text-xs text-emerald-100">En ligne</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "visitor" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex items-start space-x-2 max-w-[80%] ${
                    message.sender === "visitor"
                      ? "flex-row-reverse space-x-reverse"
                      : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.sender === "visitor"
                        ? "bg-blue-600 text-white"
                        : "bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300"
                    }`}
                  >
                    {message.sender === "visitor" ? (
                      <UserIcon className="h-4 w-4" />
                    ) : (
                      <BuildingStorefrontIcon className="h-4 w-4" />
                    )}
                  </div>
                  <div
                    className={`p-3 rounded-lg ${
                      message.sender === "visitor"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "visitor"
                          ? "text-blue-100"
                          : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center">
                    <BuildingStorefrontIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Tapez votre message..."
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white p-2 rounded-lg transition-colors"
              >
                <PaperAirplaneIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
