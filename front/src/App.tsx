import React from "react";
import { AuthProvider } from "./contexts/AuthContext";
import { ClientAuthProvider } from "./contexts/ClientAuthContext";
import { CartProvider } from "./contexts/CartContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AppProvider } from "./contexts/AppContext";
import { AppRouter } from "./router";

function App() {
  return (
    <ThemeProvider>
      <ClientAuthProvider>
        <AuthProvider>
          <CartProvider>
            <AppProvider>
              <AppRouter />
            </AppProvider>
          </CartProvider>
        </AuthProvider>
      </ClientAuthProvider>
    </ThemeProvider>
  );
}

export default App;
