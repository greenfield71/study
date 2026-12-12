import { createContext, useContext, useState, type ReactNode } from 'react';

import { api, setToken } from '@/api';

type User = { id: number; name: string; email: string };

type AuthValue = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

// Kim kirgani hamma ekranga kerak, shuning uchun Context orqali beramiz
const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  function save(data: { token: string; user: User }) {
    setToken(data.token);
    setUser(data.user);
  }

  async function login(email: string, password: string) {
    save(await api.login({ email, password }));
  }

  async function signup(name: string, email: string, password: string) {
    save(await api.signup({ name, email, password }));
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, signup, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext) as AuthValue;
}
