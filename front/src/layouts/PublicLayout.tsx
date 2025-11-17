import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../components/common/Header";
import { Footer } from "../components/common/Footer";
import { useAuth } from "../contexts/AuthContext";
import { socket } from "../utils/api";

export const PublicLayout: React.FC = () => {
  const { user } = useAuth();

  // enregistrer l'identifiant pour le temps reel
  useEffect(() => {
    if (user) socket.emit("registerConnectedClient", user?.id);
  }, []);
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
