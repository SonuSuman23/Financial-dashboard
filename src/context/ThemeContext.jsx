import React, { createContext, useContext } from 'react';
import useAppStore from '../store/useAppStore';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const { darkMode, toggleDarkMode } = useAppStore();
  
  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};