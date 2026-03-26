import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import api from "../services/api";

const STORAGE_TOKEN = "token";
const STORAGE_USER = "user";

export interface AuthUser {
  id_usuario: number;
  usuario: string;
  email?: string;
  nombre: string;
  roles: string[];
  permisos: string[];
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextValue extends AuthState {
  login: (usuario: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
  setAuth: (token: string, user: AuthUser) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadStored(): { token: string | null; user: AuthUser | null } {
  try {
    const token = localStorage.getItem(STORAGE_TOKEN);
    const userStr = localStorage.getItem(STORAGE_USER);
    if (!token || !userStr) return { token: null, user: null };
    const user = JSON.parse(userStr) as AuthUser;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    loading: true,
    isAuthenticated: false,
  });

  const setAuth = useCallback((token: string, user: AuthUser) => {
    localStorage.setItem(STORAGE_TOKEN, token);
    localStorage.setItem(STORAGE_USER, JSON.stringify(user));
    setState({
      token,
      user,
      loading: false,
      isAuthenticated: true,
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_TOKEN);
    localStorage.removeItem(STORAGE_USER);
    setState({
      token: null,
      user: null,
      loading: false,
      isAuthenticated: false,
    });
  }, []);

  const login = useCallback(
    async (usuario: string, password: string): Promise<{ ok: boolean; message?: string }> => {
      try {
        const { data } = await api.post("/auth/login", { usuario, password });
        const token = data?.token ?? data?.data?.token;
        const user = data?.user ?? data?.data?.user;
        if (data?.ok && token && user) {
          localStorage.setItem("token", typeof token === "string" ? token : String(token));
          localStorage.setItem("user", JSON.stringify(user));
          setState({
            token,
            user,
            loading: false,
            isAuthenticated: true,
          });
          return { ok: true };
        }
        return { ok: false, message: data?.message || "Error al iniciar sesión" };
      } catch (err: unknown) {
        const msg =
          (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
          "Error de conexión";
        return { ok: false, message: msg };
      }
    },
    []
  );

  useEffect(() => {
    const { token, user } = loadStored();
    if (token && user) {
      setState({
        token,
        user,
        loading: false,
        isAuthenticated: true,
      });
    } else {
      setState((s) => ({ ...s, loading: false }));
    }
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };
    window.addEventListener("auth:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
  }, [logout]);

  const value: AuthContextValue = {
    ...state,
    login,
    logout,
    setAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}

export { STORAGE_TOKEN, STORAGE_USER };
