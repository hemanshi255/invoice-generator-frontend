// src/context/AppContext.jsx

import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isAdmin") === "true",
  );

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isAdmin");
    setIsLoggedIn(false);
  };

  return (
    <AppContext.Provider value={{ isLoggedIn, setIsLoggedIn, logout }}>
      {children}
    </AppContext.Provider>
  );
};
