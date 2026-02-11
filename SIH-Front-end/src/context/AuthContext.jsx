/* eslint-disable react-refresh/only-export-components */
// src/context/AuthContext.jsx
import { createContext, useState, useEffect, useContext } from "react";
import api from "../api/axios";
import i18n from "../i18n";

// Create Context
const AuthContext = createContext();

// Provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ LOGIN
  const login = async (email, password) => {
    try {
      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setUser(res.data.user);

      // 🌍 Set language from backend
      if (res.data.user.language) {
        i18n.changeLanguage(res.data.user.language);
        localStorage.setItem("lang", res.data.user.language);
      }

      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Login failed",
      };
    }
  };

  // ✅ REGISTER
  const register = async (name, email, password) => {
    try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Default language
      i18n.changeLanguage("en");
      localStorage.setItem("lang", "en");

      setUser(res.data.user);

      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Register failed",
      };
    }
  };

  // ✅ LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("lang");

    setUser(null);
    i18n.changeLanguage("en");
  };

  // ✅ AUTO LOGIN + LANGUAGE LOAD
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedLang = localStorage.getItem("lang");

    if (savedLang) {
      i18n.changeLanguage(savedLang);
    }

    if (token) {
      api
        .get("/auth/me")
        .then((res) => {
          setUser(res.data);
          if (res.data.language) {
            i18n.changeLanguage(res.data.language);
            localStorage.setItem("lang", res.data.language);
          }
        })
        .catch(() => {
          localStorage.clear();
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom Hook
export const useAuth = () => useContext(AuthContext);
