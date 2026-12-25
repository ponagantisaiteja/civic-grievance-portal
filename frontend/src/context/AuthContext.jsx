import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const RAW_URL =
  import.meta.env.VITE_COMPLAINT_API_URL || "http://localhost:8081";

// Removes trailing "/api/complaints" if present so /api/auth/* resolves cleanly
export const COMPLAINT_BASE_URL = RAW_URL.replace(/\/api\/complaints\/?$/, "");

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("civic_token"));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("civic_user");
    return saved ? JSON.parse(saved) : null;
  });

  const saveAuth = (newToken, newUser) => {
    localStorage.setItem("civic_token", newToken);
    localStorage.setItem("civic_user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const login = async (identifier, password) => {
    const res = await fetch(`${COMPLAINT_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Invalid credentials");
    saveAuth(data.token, data.user);
    return data.user;
  };

  const register = async ({ fullName, email, phone, password }) => {
    const res = await fetch(`${COMPLAINT_BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, phone, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Registration failed");
    saveAuth(data.token, data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("civic_token");
    localStorage.removeItem("civic_user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);