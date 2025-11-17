// utils/api.ts

import axios, { AxiosInstance, AxiosResponse, AxiosError } from "axios";

import { io } from "socket.io-client";

// Définition des types génériques pour les réponses API
export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  success?: boolean;
}

export interface ApiError {
  message: string;
  status?: number;
  [key: string]: unknown;
}

export const baseURL = "http://localhost:5000";

const api: AxiosInstance = axios.create({
  baseURL: baseURL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
function getAuthTokenFromCookie() {
  const match = localStorage.getItem("token");
  return match ? match : null;
}
api.interceptors.request.use((config) => {
  const token = getAuthTokenFromCookie();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur de réponse : gestion des erreurs centralisée
api.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => response,
  (error: AxiosError<ApiError>): Promise<never> => {
    if (error.response) {
      const status = error.response.status;

      switch (status) {
        case 401:
          console.warn("Erreur 401 - Non autorisé");
          break;
        case 403:
          console.warn("Erreur 403 - Accès interdit");
          break;
        case 500:
          console.error("Erreur 500 - Serveur");
          break;
        default:
          console.error(
            `Erreur ${status} - ${
              error.response.data?.message || "Erreur inconnue"
            }`
          );
      }
    } else {
      console.error("Erreur réseau ou serveur injoignable");
    }

    return Promise.reject(error);
  }
);

let sock: any;
// design pattern singleton
export const getSocket = () => {
  try {
    if (!sock) {
      sock = io(baseURL);
      sock.emit("registerConnectedAdmin", () => {
        return localStorage.getItem("user_id");
      });
    }
    return sock;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export default api;

export const socket = io(baseURL, {
  transports: ["websocket"], // plus rapide et évite le polling
});
