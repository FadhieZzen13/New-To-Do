import React, { createContext, useContext, useState, useEffect } from 'react';

export type Theme = 'default' | 'cyberpunk' | 'matrix' | 'sunset' | 'ocean' | 'dracula';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themes: { id: Theme; name: string; preview: string }[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('default');

  const themes = [
    { id: 'default' as Theme, name: 'Default Dark', preview: 'bg-gradient-to-r from-blue-600 to-purple-600' },
    { id: 'cyberpunk' as Theme, name: 'Cyberpunk', preview: 'bg-gradient-to-r from-pink-500 to-cyan-500' },
    { id: 'matrix' as Theme, name: 'Matrix', preview: 'bg-gradient-to-r from-green-400 to-green-600' },
    { id: 'sunset' as Theme, name: 'Sunset', preview: 'bg-gradient-to-r from-orange-400 to-pink-600' },
    { id: 'ocean' as Theme, name: 'Ocean', preview: 'bg-gradient-to-r from-blue-400 to-teal-500' },
    { id: 'dracula' as Theme, name: 'Dracula', preview: 'bg-gradient-to-r from-purple-500 to-pink-500' },
  ];

  useEffect(() => {
    const savedTheme = localStorage.getItem('programmer-todo-theme') as Theme;
    if (savedTheme && themes.find(t => t.id === savedTheme)) {
      setThemeState(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('programmer-todo-theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};