import { useEffect, useRef, useState, useCallback } from "react";
import { io, Socket } from "socket.io-client";

import api, { baseURL } from "../utils/api";
import { useAuth } from "./useAuth";

const SOCKET_URL = baseURL;

type UserType = "boutique" | "plateforme";

export interface Message {
  id_room: string;
  sender_type: UserType;
  sender_id: string;
  sender_contact?: string;
  contenu_message: string;
  id_message?: string;
  media?: string;
}

export function useMessage(
  userType: UserType,

  autoConnect: boolean = true
) {
  const [messages, setMessages] = useState<Message[]>([]);
  const socketRef = useRef<Socket | null>(null);
  const { user } = useAuth();
  if (!user)
    return {
      messages: [],
      sendMessage: () => {
        return null;
      },
      socket: null,
    };
  const userId = user?.id;
  const id_room = localStorage.getItem("id_room");

  // ================================
  // 🔌 Connexion & enregistrement
  // ================================
  useEffect(() => {
    const getMessage = async () => {
      try {
        const response = await api.get(
          "/api/message/" + localStorage.getItem("id_room")
        );
        if (response.data) {
          setMessages(response.data || []);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getMessage();
  }, []);

  useEffect(() => {
    if (!autoConnect) return;

    const socket = io(SOCKET_URL, {
      transports: ["websocket"],
      reconnection: true,
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("✅ Connecté au serveur Socket");

      // Admin-boutique et admin-plateforme sont considérés comme admin
      socket.emit("registerConnectedAdmin", userId);
    });

    // ================================
    // 📩 Réception des messages
    // ================================
    socket.on("receiveMessage", (msg: Message) => {
      console.log("📨 Message reçu :", msg);
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("receiveMessageFromSomeOne", (msg: Message) => {
      console.log("📨 Message reçu d’un utilisateur :", msg);
      setMessages((prev) => [...prev, msg]);
    });

    // ================================
    // 🚪 Déconnexion
    // ================================
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [userType, userId, autoConnect]);

  // ================================
  // ✉️ Envoi de message
  // ================================
  const sendMessage = useCallback(
    (msg: Partial<Message>) => {
      const socket = socketRef.current;
      if (!socket) return;

      const fullMessage: Message = {
        ...msg,
        sender_id: userId,
        sender_type: userType,
        contenu_message: msg.contenu_message ?? "",
        id_room: id_room ?? "",

        sender_contact: msg.sender_contact ?? "",
      };
      console.log("📤 Envoi du message :", fullMessage);

      socket.emit("sendMessageToUserOrAgent", fullMessage);

      setMessages((prev) => [...prev, fullMessage]);
    },
    [userId, userType]
  );

  return {
    messages,
    sendMessage,
    setMessages,
    socket: socketRef.current,
  };
}
