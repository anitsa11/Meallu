import { createContext, useContext, useState } from 'react';
import { lightTheme, mediumTheme, darkTheme } from './colors';

const ThemeContext = createContext();

const themes = {
  light: lightTheme,
  medium: mediumTheme,
  dark: darkTheme,
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const colors = themes[theme];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}