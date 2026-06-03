"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type AuthUser = {
  name: string;
  email: string;
  token: string;
};

type AuthContextType = {
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("food_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  function login(user: AuthUser) {
    setUser(user);
    localStorage.setItem("food_user", JSON.stringify(user));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("food_user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
