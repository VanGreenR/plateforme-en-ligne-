import React, {
  createContext,
  useContext,
  useState,
  // useEffect,
  ReactNode,
} from "react";

export interface Visitor {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface ClientAuthContextType {
  visitor: Visitor | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  createAccount: () => Promise<boolean>;
  isAuthenticated: boolean;
}

const ClientAuthContext = createContext<ClientAuthContextType | undefined>(
  undefined
);

interface ClientAuthProviderProps {
  children: ReactNode;
}

export const ClientAuthProvider: React.FC<ClientAuthProviderProps> = ({
  children,
}) => {
  const [visitor, setVisitor] = useState<Visitor | null>(() => {
    const saved = localStorage.getItem("visitor");
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulation d'authentification
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Comptes demo existants
    if (email === "client@demo.mg" && password === "client123") {
      const demoVisitor: Visitor = {
        id: "visitor-demo",
        name: "Client Demo",
        email: "client@demo.mg",
        createdAt: new Date().toISOString(),
      };
      setVisitor(demoVisitor);
      localStorage.setItem("visitor", JSON.stringify(demoVisitor));
      return true;
    }

    return false;
  };

  const signup = async (
    name: string,
    email: string
    // password: string
  ): Promise<boolean> => {
    // Simulation d'inscription
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newVisitor: Visitor = {
      id: `visitor-${Date.now()}`,
      name,
      email,
      createdAt: new Date().toISOString(),
    };

    setVisitor(newVisitor);
    localStorage.setItem("visitor", JSON.stringify(newVisitor));
    return true;
  };

  const createAccount = async (): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const demoVisitor: Visitor = {
      id: "visitor-demo",
      name: "Client Demo",
      email: "client@demo.mg",
      createdAt: new Date().toISOString(),
    };

    setVisitor(demoVisitor);
    localStorage.setItem("visitor", JSON.stringify(demoVisitor));
    return true;
  };

  const logout = () => {
    setVisitor(null);
    localStorage.removeItem("visitor");
    localStorage.removeItem("cart");
    window.location.href = "/";
  };

  const isAuthenticated = !!visitor;

  return (
    <ClientAuthContext.Provider
      value={{
        visitor,
        login,
        signup,
        logout,
        createAccount,
        isAuthenticated,
      }}
    >
      {children}
    </ClientAuthContext.Provider>
  );
};

export const useClientAuth = (): ClientAuthContextType => {
  const context = useContext(ClientAuthContext);
  if (!context) {
    throw new Error("useClientAuth must be used within a ClientAuthProvider");
  }
  return context;
};
