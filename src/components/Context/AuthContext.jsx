import React, { createContext, useState, useEffect } from "react";

// Create context
export const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    username: "",
    isLoggedIn: false,
  });

  // On mount, check localStorage
  useEffect(() => {
    const access = localStorage.getItem("access");
    const username = localStorage.getItem("username");

    if (access === "true" && username) {
      setUser({ username, isLoggedIn: true });
    }
  }, []);

  // login function
  const login = (username) => {
    localStorage.setItem("access", "true");
    localStorage.setItem("username", username);
    setUser({ username, isLoggedIn: true });
  };

  // logout function
  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("username");
    setUser({ username: "", isLoggedIn: false });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
