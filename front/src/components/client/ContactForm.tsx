import React, { useState } from "react";
import api from "../../utils/api";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
}

export default function ContactModal({
  isOpen,
  onClose,
  email,
}: ContactModalProps) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailUser, setEmailUser] = useState("");
  const [subject, setsubject] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/api/contact-email", {
        email,
        message,
        emailUser,
        subject,
      });
      console.log("Envoyé :", response.data);
      alert("Message envoyé avec succès !");
      setMessage("");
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
        <h2 className="text-lg font-bold mb-4">Envoyer un email</h2>
        <form onSubmit={handleSubmit}>
          <input
            className="w-full border rounded p-2 mb-4"
            placeholder="Votre email"
            type="text"
            onChange={(e) => setEmailUser(e.target.value)}
          />
          <input
            className="w-full border rounded p-2 mb-4"
            placeholder="Objet"
            type="text"
            onChange={(e) => setsubject(e.target.value)}
          />
          <textarea
            className="w-full border rounded p-2 mb-4"
            rows={5}
            placeholder="Votre message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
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
