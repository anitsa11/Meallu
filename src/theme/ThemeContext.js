import {
    createContext,
    useContext,
    useState,
    useEffect,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
    lightTheme,
    mediumTheme,
    darkTheme,
} from './colors';

// Create context

const ThemeContext = createContext();

// Themes

const themes = {
    light: lightTheme,
    medium: mediumTheme,
    dark: darkTheme,
};

const THEME_STORAGE_KEY = 'meallu_theme';

// Theme provider

export function ThemeProvider({ children }) {

    const [theme, setThemeState] = useState('light');
    const [isLoading, setIsLoading] = useState(true);

    // Load saved theme

    useEffect(() => {

        async function loadTheme() {
            try {
                const savedTheme = await AsyncStorage.getItem(
                    THEME_STORAGE_KEY
                );

                if (
                    savedTheme &&
                    Object.hasOwn(themes, savedTheme)
                ) {
                    setThemeState(savedTheme);
                }

            } catch (error) {
                console.error('Theme loading error:', error);

            } finally {
                setIsLoading(false);
            }
        }

        loadTheme();

    }, []);

    // Change and save theme

    async function setTheme(newTheme) {

        if (!Object.hasOwn(themes, newTheme)) {
            return;
        }

        setThemeState(newTheme);

        try {
            await AsyncStorage.setItem(
                THEME_STORAGE_KEY,
                newTheme
            );

        } catch (error) {
            console.error('Theme saving error:', error);
        }
    }

    // Current colors

    const colors = themes[theme];

    // Wait for saved theme

    if (isLoading) {
        return null;
    }

    // Context values

    return (
        <ThemeContext.Provider
            value={{
                theme,
                setTheme,
                colors,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

// Custom hook

export function useTheme() {
    return useContext(ThemeContext);
}