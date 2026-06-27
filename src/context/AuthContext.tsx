"use client";

// Mock de autenticación hasta conectar backend real.
// TODO: conectar a /api/auth
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { UserVerificationStatus } from "@/types";

interface AuthUser {
  nombre: string;
  status: UserVerificationStatus;
  isCoordinator: boolean;
}

interface AuthContextValue {
  user: AuthUser | null;
  loginVerified: () => void;
  loginUnverified: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "sos-auth-mock";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw) as AuthUser);
      } catch {
        /* ignorar */
      }
    }
  }, []);

  const persist = useCallback((next: AuthUser | null) => {
    setUser(next);
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
  }, []);

  const loginVerified = useCallback(() => {
    persist({
      nombre: "Coordinador verificado",
      status: "VERIFIED",
      isCoordinator: true,
    });
  }, [persist]);

  const loginUnverified = useCallback(() => {
    persist({
      nombre: "Usuario ciudadano",
      status: "UNVERIFIED",
      isCoordinator: false,
    });
  }, [persist]);

  const logout = useCallback(() => persist(null), [persist]);

  return (
    <AuthContext.Provider
      value={{ user, loginVerified, loginUnverified, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
