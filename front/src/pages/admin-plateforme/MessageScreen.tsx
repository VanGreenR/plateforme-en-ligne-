import React, { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { Image, Send, X } from "lucide-react";
import api, { socket } from "../../utils/api";
import { useAuth } from "../../contexts/AuthContext";
import { Image as ImageIcon, Mic, Trash } from "lucide-react";
const lien = "http://localhost:5000";

// Define the expected response type from backend (customize as needed)
interface UploadedImageResponse {
  id: string;
  url: string;
  message?: string;
  [key: string]: any;
}

interface Room {
  id_room: string;
  nom: string;
  user_id: string;
  lastMessage?: Message | undefined; // ou le bon type
}

// Define your user type if available
interface User {
  id: string;
  name: string;
  firstName: string;
  [key: string]: any;
}

interface ContentMessageProps {
  id_room: string | null | undefined;
  user_id: string | null | undefined;
  nom: string;
}

interface roomInterface {
  id_room?: string;
  user?: User;
  user_id: string;
  nom: string;
  [key: string]: any;
}

interface Message {
  id_message?: string;
  contenu_message?: string;
  media?: string;
  sender_type?: "boutique" | "plateforme";
  createdAt?: string;
}

interface MessProps {
  room: roomInterface;
  message?: Message;
  setnom: React.Dispatch<React.SetStateAction<string>>;
  setselectedRoom: React.Dispatch<React.SetStateAction<roomInterface | null>>;
}

interface BubbleProps {
  bgcolor: string;
  color: string;
  message: string;
  media?: string;
}
export default function MessageScreen() {
  const [selectedRoom, setselectedRoom] = useState<roomInterface | null>(null);

  const [nom, setnom] = useState("");

  return (
    <div className="flex w-full flex-row justify-between gap-10 z-10 bg-white dark:bg-gray-500">
      <div className="h-screen w-3/4 rounded-sm border border-stroke bg-white shadow-lg dark:border-strokedark dark:bg-boxdark">
        <ContentMessage
          id_room={selectedRoom ? selectedRoom.id_room : null}
          nom={selectedRoom ? selectedRoom.user?.name || "" : nom}
          user_id={selectedRoom ? selectedRoom.user_id : null}
        />
      </div>
      <div className="w-1/3">
        <SideBar setselectedRoom={setselectedRoom} setnom={setnom} />
      </div>
    </div>
  );
}
const SideBar = ({
  setselectedRoom,
  setnom,
}: {
  setselectedRoom: React.Dispatch<React.SetStateAction<roomInterface | null>>;
  setnom: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const [data, setData] = useState<Room[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    getAllMessages();
  }, []);
  useEffect(() => {
    socket.on("receiveMessage", (newMessageData) => {
      console.log(newMessageData);
      getAllMessages();
    });
  }, []);

  const getAllMessages = async () => {
    try {
      const response = await api.get(`/api/message/get-all-room-admin`);

      setData(response.data);
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  return (
    <div className="flex w-full flex-col gap-6 rounded-lg bg-white p-4 shadow-lg dark:bg-gray-800 z-10 h-screen">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-black">
          Discussions
        </h1>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher..."
          className="w-full rounded-md border border-gray-300 bg-white py-2 pl-10 pr-3 text-sm text-gray-700 placeholder-white focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-200 dark:border-gray-700 dark:bg-white dark:text-white dark:placeholder-gray-500"
        />
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 fill-gray-400 dark:fill-gray-500"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 20 20"
        >
          <path d="M9.16666 3.33332C5.945 3.33332 3.33332 5.945 3.33332 9.16666C3.33332 12.3883 5.945 15 9.16666 15C12.3883 15 15 12.3883 9.16666 3.33332ZM1.66666 9.16666C1.66666 5.02452 5.02452 1.66666 9.16666 1.66666C13.3088 1.66666 16.6667 5.02452 16.6667 9.16666C16.6667 13.3088 13.3088 16.6667 9.16666 16.6667C5.02452 16.6667 1.66666 13.3088 1.66666 9.16666Z" />
          <path d="M13.2857 13.2857C13.6112 12.9603 14.1388 12.9603 14.4642 13.2857L18.0892 16.9107C18.4147 17.2362 18.4147 17.7638 18.0892 18.0892C17.7638 18.4147 17.2362 18.4147 16.9107 18.0892L13.2857 14.4642C12.9603 14.1388 12.9603 13.6112 13.2857 13.2857Z" />
        </svg>
      </div>

      {/* Messages List */}
      <div className="flex flex-col gap-4 ">
        {data.map((room, index) => {
          return (
            <Mess
              key={index}
              room={room}
              message={room?.lastMessage}
              setselectedRoom={setselectedRoom}
              setnom={setnom}
            />
          );
        })}
      </div>
    </div>
  );
};

const Mess: React.FC<MessProps> = ({
  room,
  message,
  setnom,
  setselectedRoom,
}) => {
  const userName = room.user?.name || "Utilisateur inconnu";
  const messageContent = message?.media
    ? "a envoyé une photo"
    : message?.contenu_message || "Pas encore de message";

  const senderType = message?.sender_type === "boutique" ? "Boutique" : "Vous";

  return (
    <div
      onClick={() => {
        setnom(userName);
        setselectedRoom(room);
        console.log("========= selected room ========= ", room);
      }}
      className="flex cursor-pointer items-center gap-3 rounded-lg bg-gray-100 p-3 hover:bg-white dark:bg-gray-700 dark:hover:bg-gray-600"
    >
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-800 dark:text-white">
          {userName}
        </p>
        <p className="text-xs text-gray-700 dark:text-gray-300">
          {senderType}: {messageContent}
        </p>
        {message?.createdAt && (
          <p className="text-right text-xs text-gray-400 dark:text-gray-500">
            {format(new Date(message.createdAt), "HH:mm")}
          </p>
        )}
      </div>
    </div>
  );
};

const ContentMessage: React.FC<ContentMessageProps> = ({
  id_room,
  user_id,
  nom,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { user } = useAuth();
  const [messageText, setMessageText] = useState("");
  const [photoFile, setphotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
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
        "/api/message/new-message-plateforme/",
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
      sender_type: "plateforme",
      media: uploadedImage?.media || null, // ajouter l'image si upload ok
    };

    setMessageText(""); // reset text
    socket.emit("sendMessageToBoutique", messageData);
  };

  useEffect(() => {
    const handleNewMessage = (messageData: Message) => {
      console.log("Giving up everything", messageData);
      setMessages((prev) =>
        prev.some((msg) => msg.id_message === messageData.id_message)
          ? prev
          : [...prev, messageData]
      );
    };
    fetchMessages();

    socket.on("receiveMessageFromAdminToBoutique", handleNewMessage);

    // ✅ Proper cleanup — don't return the socket
    return () => {
      socket.off("receiveMessage", handleNewMessage);
    };
  }, [id_room, user_id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!id_room) {
    return (
      <div className="flex h-full w-full items-center justify-center ">
        <h1 className="text-black">Veuillez sélectionner une discussion</h1>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between p-4  ">
      <div className="text-lg font-semibold text-gray-800 shadow-lg p-4">
        Discussion avec {nom}
      </div>

      <div className="h-screen w-full overflow-y-auto dark:bg-black">
        {messages.map((msg, index) => (
          <div key={index} className="flex flex-row justify-between ">
            {msg.sender_type === "plateforme" && <div />}{" "}
            <Bubble
              message={msg.contenu_message || ""}
              bgcolor={msg.sender_type === "plateforme" ? "blue" : "#f0f0f0"}
              color={msg.sender_type === "plateforme" ? "white" : "black"}
              media={msg.media}
            />
          </div>
        ))}
        <div ref={messagesEndRef}></div>
      </div>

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
  );
};

// const Bubble: React.FC<BubbleProps> = ({ bgcolor, color, message, media }) => (
//   <div
//     style={{ backgroundColor: bgcolor, color }}
//     className="flex max-w-[300px] flex-col rounded-lg p-4"
//   >
//     {media && (
//       <img
//         src={`${lien}${media}`}
//         alt="Attached"
//         width={200}
//         height={200}
//         className="rounded mb-2 cursor-pointer"
//         onClick={() => alert("Image clicked")}
//       />
//     )}
//     <div>{message}</div>
//   </div>
// );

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
      {message && <div>{message}</div>}
    </div>
  );
};

export { Mess, ContentMessage };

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
    formData.append("sender_type", "plateforme");
    formData.append("sender_id", user?.id || "");

    try {
      const response = await api.post(
        "/api/message/new-message-plateforme/",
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
        sender_type: "plateforme",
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
    <div className="w-full">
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
        <div className="flex w-full items-center gap-3 bg-white rounded-full px-4 py-2 shadow-md">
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
            className="flex-grow text-black bg-transparent outline-none px-3"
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
