import React, { useState, useRef, useEffect } from "react";
import {
  ChatBubbleLeftRightIcon,
  XMarkIcon,
  PaperAirplaneIcon,
  UserIcon,
  ComputerDesktopIcon,
} from "@heroicons/react/24/outline";
import api, { socket } from "../../utils/api";
import { io, Socket } from "socket.io-client";
import { useMessage } from "../../hooks/useMessage";
import { ImageIcon, Mic, Send, Trash, X } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

interface UploadedImageResponse {
  id: string;
  url: string;
  message?: string;
  [key: string]: any;
}

interface Message {
  id_message?: string;
  contenu_message?: string;
  media?: string;
  sender_type?: "boutique" | "plateforme";
  createdAt?: string;
  id_room?: string;
  sender_id?: string;
}

interface ChatbotProps {
  context?: "public" | "boutique";
  boutiqueId?: string;
}
// Define your user type if available
interface User {
  id: string;
  name: string;
  firstName: string;
  [key: string]: any;
}

// Configuration Socket.IO
const lien = "http://localhost:5000";

export const Chatbot: React.FC<ChatbotProps> = ({
  context = "public",
  boutiqueId,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  console.log(context, boutiqueId);

  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);

  const [messageText, setMessageText] = useState("");
  const [photoFile, setphotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [selectedRoom] = useState({
    id_room: localStorage.getItem("id_room") || "",
    nom: localStorage.getItem("nom_user") || "Utilisateur",
    user_id: localStorage.getItem("user_id") || "",
    user_type: localStorage.getItem("user_type") || "boutique",
  });
  const id_room = localStorage.getItem("id_room");

  const uploadImage = async (
    file: File,
    id_room: string | null | undefined,
    user: User | null
  ): Promise<UploadedImageResponse | null> => {
    const formData = new FormData();
    formData.append("media", file); // ✅ passe le vrai File
    formData.append("id_room", id_room || "");
    formData.append("sender_type", "plateforme");
    formData.append("sender_id", user?.id || "");

    console.warn("Uploading image....");
    try {
      const response = await api.post<UploadedImageResponse>(
        "/api/message/new-message-boutique/",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log(response.data);
      if (response.status === 201) return response.data;
      return null;
    } catch (error) {
      console.error("Error uploading image:", error);
    }

    return null;
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setphotoFile(file); // Stocker le fichier pour l'envoyer plus tard

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") setPhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSend = async () => {
    if (!messageText.trim() && !photoFile) return; // rien à envoyer

    let uploadedImage: UploadedImageResponse | null = null;

    if (photoFile) {
      // envoyer l'image
      uploadedImage = await uploadImage(photoFile, id_room, user);
      setphotoFile(null); // reset
      setPhotoPreview(null); // reset
    }

    const messageData = {
      id_room,
      contenu_message: messageText.trim() || "",
      sender_id: user?.id,
      sender_type: "boutique",
      media: uploadedImage?.media || null, // ajouter l'image si upload ok
    };

    setMessageText(""); // reset text
    socket.emit("sendMessageToBoutique", messageData);
  };

  const fetchMessages = async () => {
    if (id_room) {
      try {
        const response = await api.get(`/api/message/${id_room}`);
        setMessages(response.data);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    }
  };

  useEffect(() => {
    const handleNewMessage = (messageData: Message) => {
      console.log("Giving up everything", messageData);

      setMessages((prev: Message[]) => {
        // If message already exists, return previous state
        if (prev.some((msg) => msg.id_message === messageData.id_message)) {
          return prev;
        }

        // Otherwise, append it
        return [...prev, messageData] as Message[];
      });
    };
    fetchMessages();

    socket.on("receiveMessage", handleNewMessage);
    // ✅ Proper cleanup — don't return the socket
    return () => {
      socket.off("receiveMessage", handleNewMessage);
    };
  }, [id_room]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Notifier que l'utilisateur est en train d'écrire
  const handleTyping = (value: string) => {
    setMessageText(value);

    if (socket && socket.connected) {
      socket.emit("user:typing", {
        roomId: selectedRoom.id_room,
        userId: selectedRoom.user_id,
        isTyping: value.length > 0,
      });
    }
  };

  const quickActions = [
    "Ajouter un produit",
    "Voir mes commandes",
    "Créer une promotion",
    "Paramètres boutique",
  ];

  return (
    <>
      {/* Bouton flottant */}
      {!isOpen && (
        <button
          data-chatbot-trigger
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
        >
          <ChatBubbleLeftRightIcon className="h-6 w-6" />
          {/* Badge de notification si nécessaire */}
        </button>
      )}

      {/* Fenêtre de chat */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-blue-600 text-white rounded-t-xl">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center relative">
                <ComputerDesktopIcon className="h-5 w-5" />
                {/* Indicateur de connexion */}
                <div
                  className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${"bg-green-500"}`}
                ></div>
              </div>
              <div>
                <h3 className="font-semibold">Assistant </h3>
                <p className="text-xs text-blue-100"></p>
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
            {messages.map((msg, index) => (
              <div key={index} className="flex flex-row justify-between ">
                {msg.sender_type === "boutique" && <div />}{" "}
                <Bubble
                  message={msg.contenu_message || ""}
                  bgcolor={msg.sender_type === "boutique" ? "blue" : "#f0f0f0"}
                  color={msg.sender_type === "boutique" ? "white" : "black"}
                  media={msg.media}
                />
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          {/* Actions rapides */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                Questions fréquentes :
              </p>
              <div className="flex flex-wrap gap-1">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => setMessageText(action)}
                    className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <ChatInput
              id_room={id_room}
              user={user}
              socket={socket}
              handleSend={handleSend}
              handleImageChange={handleImageChange}
              messageText={messageText}
              setMessageText={setMessageText}
              photoPreview={photoPreview}
              setPhotoPreview={setPhotoPreview}
              photoFile={photoFile}
            />
          </div>
        </div>
      )}
    </>
  );
};

interface BubbleProps {
  bgcolor: string;
  color: string;
  message: string;
  media?: string;
}

const Bubble: React.FC<BubbleProps> = ({ bgcolor, color, message, media }) => {
  // Détecter le type du média selon l’extension
  const getMediaType = (url: string) => {
    const ext = url.split(".").pop()?.toLowerCase();
    if (!ext) return "unknown";
    if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) return "image";
    if (["mp3", "wav", "ogg", "webm"].includes(ext)) return "audio";
    if (["mp4", "mov", "avi", "mkv", "webm"].includes(ext)) return "video";
    return "unknown";
  };

  const type = media ? getMediaType(media) : null;

  return (
    <div
      style={{ backgroundColor: bgcolor, color }}
      className="flex max-w-[300px] flex-col rounded-lg p-3"
    >
      {/* Affichage dynamique selon le type de média */}
      {media && (
        <>
          {type === "image" && (
            <img
              src={`${lien}${media}`}
              alt="Image"
              className="rounded mb-2 max-w-full cursor-pointer"
              onClick={() => window.open(`${lien}${media}`, "_blank")}
            />
          )}

          {type === "audio" && (
            <audio controls className="w-full mb-2" src={`${lien}${media}`}>
              Votre navigateur ne supporte pas la lecture audio.
            </audio>
          )}

          {type === "video" && (
            <video
              controls
              className="rounded mb-2 w-full"
              src={`${lien}${media}`}
            />
          )}
        </>
      )}

      {/* Texte du message */}
      {message.trim() && <div>{message}</div>}
    </div>
  );
};

type Props = {
  id_room: string | null | undefined;
  user: any;
  socket: any;
  handleSend: () => void;
  handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  messageText: string;
  setMessageText: (s: string) => void;
  photoPreview: string | undefined | null;
  setPhotoPreview: (s: string | null) => void;
  photoFile: any;
};

export function ChatInput({
  id_room,
  user,
  socket,
  handleSend,
  handleImageChange,
  messageText,
  setMessageText,
  photoPreview,
  setPhotoPreview,
  photoFile,
}: Props) {
  // states
  const [state, setState] = useState<"idle" | "recording" | "recorded">("idle");
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [timer, setTimer] = useState(0); // secondes d'enregistrement

  // refs pour MediaRecorder / stream / chunks
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<number | null>(null);

  // start recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mr = new MediaRecorder(stream);
      mediaRecorderRef.current = mr;
      chunksRef.current = [];

      mr.ondataavailable = (e: BlobEvent) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };

      mr.onstop = () => {
        // créer blob seulement si on a des chunks
        if (chunksRef.current.length > 0) {
          const blob = new Blob(chunksRef.current, { type: "audio/webm" });
          setAudioBlob(blob);
          setState("recorded");
        } else {
          // pas de données -> retour à idle
          setAudioBlob(null);
          setState("idle");
        }
        // stop timer
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      };

      // démarre
      mr.start();
      setTimer(0);
      setState("recording");

      // démarre chrono
      timerRef.current = window.setInterval(() => {
        setTimer((t) => t + 1);
      }, 1000);
    } catch (err) {
      console.error("Erreur accès micro :", err);
      setState("idle");
    }
  };

  // stop recording (arrête et laisse l'audio être traité par onstop)
  const stopRecording = () => {
    const mr = mediaRecorderRef.current;
    if (mr && mr.state !== "inactive") {
      mr.stop();
    } else {
      // si pas de mediaRecorder actif, nettoyer
      setState("idle");
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    // stop and release stream tracks
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    mediaRecorderRef.current = null;
  };

  // delete / cancel enregistrement (pendant l'enregistrement ou après)
  const deleteRecording = () => {
    // si on est en enregistrement -> stop et ignorer chunks
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      // on veut supprimer — donc vider chunks avant onstop
      chunksRef.current = [];
      mediaRecorderRef.current.stop();
    }
    // si on est en state 'recorded' on supprime le blob
    if (state === "recorded") {
      setAudioBlob(null);
      setState("idle");
      setTimer(0);
    } else {
      // si on était recording, on doit revenir à idle (onstop gèrera)
      setState("idle");
      setAudioBlob(null);
      setTimer(0);
    }

    // libérer stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    mediaRecorderRef.current = null;
    chunksRef.current = [];
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // upload media helper
  const uploadMedia = async (file: Blob) => {
    const formData = new FormData();
    formData.append(
      "media",
      new File([file], "audio.webm", { type: "audio/webm" })
    );
    formData.append("id_room", id_room || "");
    formData.append("sender_type", "boutique");
    formData.append("sender_id", user?.id || "");

    try {
      const response = await api.post(
        "/api/message/new-message-boutique/",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      if (response.status === 201) return response.data;
      return null;
    } catch (error) {
      console.error("Erreur upload audio:", error);
      return null;
    }
  };

  // envoyer l'audio (après enregistrement)
  const handleSendAudio = async () => {
    if (!audioBlob) return;
    const uploaded = await uploadMedia(audioBlob);
    if (uploaded) {
      socket.emit("sendMessageToBoutique", {
        id_room,
        contenu_message: "",
        sender_id: user?.id,
        sender_type: "boutique",
        media: uploaded.media,
      });
      // cleanup
      setAudioBlob(null);
      setState("idle");
      setTimer(0);
    }
  };

  // cleanup url/objecturl si besoin (si tu utilises URL.createObjectURL ailleurs)
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
      // release stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      mediaRecorderRef.current = null;
      streamRef.current = null;
      chunksRef.current = [];
    };
  }, []);

  // format timer hh:mm:ss simple
  const formatTimer = (s: number) => {
    const m = Math.floor(s / 60)
      .toString()
      .padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  return (
    <div className="w-full ">
      {/* --- EN-REGISTREMENT: Masque tout le reste et affiche barre d'enregistrement --- */}
      {state === "recording" ? (
        <div className="flex items-center justify-between bg-red-50 border border-red-200 p-3 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse" />
            <div className="text-sm font-medium text-red-700">
              Enregistrement...
            </div>
            <div className="text-xs text-gray-500 ml-2">
              {formatTimer(timer)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                // arrêter puis garder le résultat (onstop créera audioBlob -> state 'recorded')
                stopRecording();
              }}
              className="px-3 py-2 rounded bg-white border text-sm"
            >
              Arrêter
            </button>

            <button
              onClick={deleteRecording}
              className="px-3 py-2 rounded bg-red-100 text-red-600 flex items-center gap-2"
            >
              <Trash size={22} />
            </button>
          </div>
        </div>
      ) : state === "recorded" ? (
        /* --- APRES ENREGISTREMENT : montrer options send / delete --- */
        <div className="flex items-center justify-between bg-gray-50 border p-3 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <div className="text-sm font-medium">Message vocal prêt</div>
              <div className="text-xs text-gray-500">{formatTimer(timer)}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={deleteRecording}
              className="px-3 py-2 rounded bg-white border text-sm flex items-center gap-2"
            >
              <X size={14} /> Supprimer
            </button>

            <button
              onClick={handleSendAudio}
              className="px-3 py-2 rounded bg-primary text-black flex items-center gap-2"
            >
              <Send size={22} />
            </button>
          </div>
        </div>
      ) : (
        /* --- IDLE: UI normale (masquée quand on enregistre) --- */
        <div className="flex w-full items-center  bg-white rounded-full px-4 py-2 shadow-md">
          {/* Upload image */}
          <label htmlFor="image-upload" className="cursor-pointer">
            <ImageIcon className="text-gray-500 hover:text-primary" size={25} />
            <input
              id="image-upload"
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleImageChange}
            />
          </label>
          {photoPreview && (
            <div className="relative">
              <X
                className="absolute left-0 top-0 cursor-pointer "
                style={{ width: 20, height: 20, color: "white" }}
                onClick={() => {
                  setPhotoPreview(null);
                }}
              />
              <img
                src={photoPreview}
                width={80}
                height={80}
                alt="Preview"
                style={{ objectFit: "cover", borderRadius: "10px" }}
              />
            </div>
          )}

          {/* Message input */}
          <input
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Écrire un message..."
            className="flex-grow text-black bg-transparent outline-none px-3 w-[80%]"
          />

          {/* Bouton micro / démarrer enregistrement */}
          <button
            onClick={startRecording}
            className="p-2 rounded-full text-gray-600 hover:text-primary"
          >
            <Mic size={22} />
          </button>

          {/* Send text message */}
          <button
            onClick={handleSend}
            disabled={!messageText.trim() && !photoFile}
            className={`p-2 rounded-full ${
              messageText.trim() || photoFile ? "text-primary" : "text-gray-300"
            }`}
          >
            <Send size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
