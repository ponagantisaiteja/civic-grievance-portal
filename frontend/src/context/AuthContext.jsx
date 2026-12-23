import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("civic_auth_user");
    return saved ? JSON.parse(saved) : null;
  });

  const loginCitizen = (name, phone) => {
    const session = { role: "CITIZEN", name, phone };
    setUser(session);
    localStorage.setItem("civic_auth_user", JSON.stringify(session));
  };

  const loginOffice = (email, department) => {
    const session = { role: "OFFICE", email, department };
    setUser(session);
    localStorage.setItem("civic_auth_user", JSON.stringify(session));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("civic_auth_user");
  };

  return (
    <AuthContext.Provider value={{ user, loginCitizen, loginOffice, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);