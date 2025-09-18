import React, { useState, useEffect, createContext, useContext } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { motion, AnimatePresence } from "framer-motion";
import { SunIcon, MoonIcon, LogoutIcon, PlusIcon, ChartBarIcon } from "@heroicons/react/outline";

// Dark Mode Context
const DarkModeContext = createContext();

export const DarkModeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDark));
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const toggleDarkMode = () => setIsDark(!isDark);

  return (
    <DarkModeContext.Provider value={{ isDark, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => useContext(DarkModeContext);

// import React, { createContext, useState, useContext, useEffect } from "react";

// // Create context
// const DarkModeContext = createContext();

// // Provider component
// export const DarkModeProvider = ({ children }) => {
//   // Try to load saved dark mode preference from localStorage
//   const [darkMode, setDarkMode] = useState(() => {
//     const saved = localStorage.getItem("darkMode");
//     return saved ? JSON.parse(saved) : false;
//   });

//   // Save to localStorage whenever dark mode changes
//   useEffect(() => {
//     localStorage.setItem("darkMode", JSON.stringify(darkMode));
//     // Optional: Apply/remove Tailwind dark class to <html>
//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [darkMode]);

//   // Toggle function
//   const toggleDarkMode = () => setDarkMode((prev) => !prev);

//   return (
//     <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
//       {children}
//     </DarkModeContext.Provider>
//   );
// };

// // Custom hook to use dark mode
// export const useDarkMode = () => useContext(DarkModeContext);

