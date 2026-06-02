import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AUTH_KEY = "urban_admin_auth_v1";
const ADMIN_USERNAME = "admin urban";
const ADMIN_PASSWORD = "admin@4560#";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load session from sessionStorage on mount
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(AUTH_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setUser(parsed.user || null);
      }
    } catch (e) {
      console.warn("Auth read error", e);
    } finally {
      setLoading(false);
    }
  }, []);

  // Login logic
  const login = async (username, password) => {
    if (username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      const payload = {
        user: { username: ADMIN_USERNAME, role: "admin" },
        loggedAt: new Date().toISOString(),
      };
      sessionStorage.setItem(AUTH_KEY, JSON.stringify(payload));
      setUser(payload.user);
      return { ok: true };
    }
    return { ok: false, message: "Invalid username or password" };
  };

  // Logout logic
  const logout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
