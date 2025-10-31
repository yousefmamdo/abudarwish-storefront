import { createContext, useContext, useEffect, useState } from "react";
import { storage } from "../utils/storage";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  useEffect(() => { const s = storage.get(storage.keys.SESSION, null); if (s) setUser(s); }, []);

  const register = ({ name, email, password }) => {
    const users = storage.get(storage.keys.USERS, []);
    if (users.find(u => u.email === email)) throw new Error("البريد مستخدم مسبقاً");
    const newUser = { name, email, password, role:"user" };
    storage.set(storage.keys.USERS, [...users, newUser]);
    const session = { name, email, role:"user" };
    storage.set(storage.keys.SESSION, session); setUser(session);
  };

  const login = ({ email, password }) => {
    const users = storage.get(storage.keys.USERS, []);
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) throw new Error("بيانات الدخول غير صحيحة");
    const session = { name: found.name, email: found.email, role: found.role || "user" };
    storage.set(storage.keys.SESSION, session); setUser(session);
  };

  const logout = () => { localStorage.removeItem(storage.keys.SESSION); setUser(null); };

  return <AuthCtx.Provider value={{ user, register, login, logout }}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);
