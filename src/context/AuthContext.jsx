// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { mockApi } from "../services/api";

// Create context
const AuthContext = createContext();

// Provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => mockApi.getCurrentUser());
  const navigate = useNavigate();

  const login = (email, password) => {
    const loggedInUser = mockApi.login(email, password);
    if (loggedInUser) {
      setUser(loggedInUser);
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  const register = (name, email, password) => {
    const newUser = mockApi.register(name, email, password);
    if (newUser) {
      setUser(newUser);
      navigate("/dashboard");
    }
  };

  const logout = () => {
    mockApi.logout();
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook for consuming context
export const useAuth = () => useContext(AuthContext);
