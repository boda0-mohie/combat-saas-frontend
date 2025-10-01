// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
import authService from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // عند التحميل نحاول نجيب user من localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser)); // هنا هيبقى فيه role, name, email, token
      } catch (err) {
        console.error("Failed to parse stored user:", err);
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  // register via authService
  const register = async (userData) => {
    const data = await authService.register(userData);
    if (data) setUser(data); // data فيه role و token وكل حاجة
    return data;
  };

  // login via authService
  const login = async (credentials) => {
    const data = await authService.login(credentials);
    if (data) setUser(data);
    return data;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// convenience hook
export const useAuth = () => useContext(AuthContext);
