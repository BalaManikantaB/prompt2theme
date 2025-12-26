// src/theme/ThemeContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { defaultTheme } from "./defaultTheme";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(defaultTheme);

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--primary", theme.primaryColor);
    root.style.setProperty("--background", theme.backgroundColor);
    root.style.setProperty("--text", theme.textColor);
    root.style.setProperty("--card", theme.cardColor);
    root.style.setProperty("--radius", theme.borderRadius);
    root.style.setProperty("--font", theme.fontFamily);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
