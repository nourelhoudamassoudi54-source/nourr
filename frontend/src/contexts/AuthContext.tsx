import React, { createContext, useContext, useState, useCallback } from "react";
import { authAPI } from "../lib/api";

export type UserRole = "ADMIN_RH" | "MANAGER" | "SALARIE";

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: UserRole;
  adminRHId?: number;  // ✅
  managerId?: number;  // ✅
  salarieId?: number;  // ✅
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem("onboard_user");
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const login = useCallback(async (email: string, password: string) => {
    try {
      const data = await authAPI.login(email, password);
      const { access_token, user: apiUser } = data;

      localStorage.setItem("token", access_token);
      localStorage.setItem("onboard_user", JSON.stringify(apiUser));
      document.cookie = `token=${access_token}; path=/; max-age=86400`;

      setUser(apiUser);
      return true;
    } catch (error) {
      console.error("Login failed:", error);
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("onboard_user");
    document.cookie = "token=; path=/; max-age=0";
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};