import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "student" | "teacher";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("lf_user");
    if (stored) { try { setUser(JSON.parse(stored)); } catch {} }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 700));
    const stored = localStorage.getItem("lf_accounts");
    const accounts: User[] = stored ? JSON.parse(stored) : [];
    const found = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (!found) return false;
    setUser(found);
    localStorage.setItem("lf_user", JSON.stringify(found));
    return true;
  };

  const register = async (name: string, email: string, _password: string, role: UserRole): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 700));
    const stored = localStorage.getItem("lf_accounts");
    const accounts: User[] = stored ? JSON.parse(stored) : [];
    if (accounts.find(a => a.email.toLowerCase() === email.toLowerCase())) return false;
    const avatar = name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
    const newUser: User = { id: Date.now().toString(), name, email, avatar, role };
    accounts.push(newUser);
    localStorage.setItem("lf_accounts", JSON.stringify(accounts));
    setUser(newUser);
    localStorage.setItem("lf_user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => { setUser(null); localStorage.removeItem("lf_user"); };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
