import {
    createContext,
    useContext,
    useState,
    useEffect,
    useRef,
} from 'react';

import { Alert } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
    lightTheme,
    mediumTheme,
    darkTheme,
} from './colors';

// Context

import { useAuth } from '../context/AuthContext';

// Services

import {
    createUserProfile,
    getUserProfile,
    updateUserTheme,
} from '../services/userService';

// Create context

const ThemeContext = createContext();

// Themes

const themes = {
    light: lightTheme,
    medium: mediumTheme,
    dark: darkTheme,
};

const THEME_STORAGE_KEY = 'meallu_theme';

// Validate theme

function isValidTheme(theme) {
    return ['light', 'medium', 'dark'].includes(theme);
}

// Theme provider

export function ThemeProvider({ children }) {

    const { user, loading } = useAuth();

    const userId = user?.uid || null;

    const [themeData, setThemeData] = useState({
        userId: null,
        theme: 'light',
    });

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const savingRef = useRef(false);

    const theme = themeData.userId === userId
        ? themeData.theme
        : 'light';

    // Load saved theme

    useEffect(() => {

        if (loading) {
            return;
        }

        let active = true;

        setIsLoading(true);

        async function loadTheme() {
            try {
                let savedTheme;

                if (userId) {

                    // Registered user

                    await createUserProfile(user);

                    const profile = await getUserProfile(userId);

                    savedTheme = profile?.theme;

                } else {

                    // Guest user

                    savedTheme = await AsyncStorage.getItem(
                        THEME_STORAGE_KEY
                    );
                }

                if (active) {
                    setThemeData({
                        userId,
                        theme: isValidTheme(savedTheme)
                            ? savedTheme
                            : 'light',
                    });
                }

            } catch (error) {
                console.error('Theme loading error:', error);

                if (active) {
                    setThemeData({
                        userId,
                        theme: 'light',
                    });
                }

            } finally {
                if (active) {
                    setIsLoading(false);
                }
            }
        }

        loadTheme();

        return () => {
            active = false;
        };

    }, [userId, loading]);

    // Change and save theme

    async function setTheme(newTheme) {

        if (
            !isValidTheme(newTheme) ||
            loading ||
            isLoading ||
            savingRef.current ||
            themeData.userId !== userId
        ) {
            return;
        }

        if (newTheme === theme) {
            return;
        }

        const previousTheme = theme;

        savingRef.current = true;
        setIsSaving(true);

        setThemeData({
            userId,
            theme: newTheme,
        });

        try {

            if (userId) {

                // Save user theme in Firebase

                await createUserProfile(user);

                await updateUserTheme(
                    userId,
                    newTheme
                );

            } else {

                // Save guest theme locally

                await AsyncStorage.setItem(
                    THEME_STORAGE_KEY,
                    newTheme
                );
            }

        } catch (error) {

            console.error('Theme saving error:', error);

            setThemeData(current =>
                current.userId === userId
                    ? {
                        userId,
                        theme: previousTheme,
                    }
                    : current
            );

            Alert.alert(
                'Unable to save theme',
                'Please try again.'
            );

        } finally {
            savingRef.current = false;
            setIsSaving(false);
        }
    }

    // Current colors

    const colors = themes[theme];

    // Context values

    return (
        <ThemeContext.Provider
            value={{
                theme,
                setTheme,
                colors,
                isLoading: loading || isLoading,
                isSaving,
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