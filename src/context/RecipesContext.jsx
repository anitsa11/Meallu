import {
    createContext,
    useContext,
    useState,
    useEffect,
    useRef,
} from 'react';

import { Alert } from 'react-native';

// Context

import { useAuth } from './AuthContext';

// Services

import { getAllRecipes } from '../services/recipesService';

import {
    subscribeToFavorites,
    addFavorite,
    removeFavorite,
} from '../services/favoritesService';

const RecipesContext = createContext(null);

export function RecipesProvider({ children }) {

    // Authentication

    const { user } = useAuth();

    const userId = user?.uid;

    // States

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [favoritesData, setFavoritesData] = useState({
        userId: null,
        ids: [],
    });

    const [favoritesLoading, setFavoritesLoading] = useState(false);
    const [favoritesError, setFavoritesError] = useState(null);

    const pendingFavorites = useRef(new Set());

    const favoriteIds =
        userId && favoritesData.userId === userId
            ? favoritesData.ids
            : [];

    // Fetch recipes

    async function loadRecipes() {
        try {
            setLoading(true);
            setError(null);

            const data = await getAllRecipes();

            setRecipes(data);

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadRecipes();
    }, []);

    // Load favorites

    useEffect(() => {
        setFavoritesData({
            userId,
            ids: [],
        });

        setFavoritesError(null);

        if (!userId) {
            setFavoritesLoading(false);

            return;
        }

        let active = true;

        setFavoritesLoading(true);

        const unsubscribe = subscribeToFavorites(
            userId,

            (ids) => {
                if (!active) {
                    return;
                }

                setFavoritesData({
                    userId,
                    ids,
                });

                setFavoritesLoading(false);
                setFavoritesError(null);
            },

            (error) => {
                if (!active) {
                    return;
                }

                console.error(
                    'Favorites loading error:',
                    error
                );

                setFavoritesError(error.message);
                setFavoritesLoading(false);
            }
        );

        return () => {
            active = false;
            unsubscribe();
        };

    }, [userId]);

    // Toggle favorite

    async function toggleFavorite(recipeId) {
        if (!userId) {
            Alert.alert(
                'Login required',
                'Please log in to save your favorite recipes.'
            );

            return;
        }

        if (
            favoritesLoading ||
            favoritesData.userId !== userId
        ) {
            return;
        }

        if (favoritesError) {
            Alert.alert(
                'Favorites unavailable',
                'Unable to load your favorite recipes.'
            );

            return;
        }

        const operationKey = `${userId}:${recipeId}`;

        if (pendingFavorites.current.has(operationKey)) {
            return;
        }

        pendingFavorites.current.add(operationKey);

        try {
            if (favoriteIds.includes(recipeId)) {
                await removeFavorite(
                    userId,
                    recipeId
                );

            } else {
                await addFavorite(
                    userId,
                    recipeId
                );
            }

        } catch (error) {
            console.error(
                'Favorite update error:',
                error
            );

            Alert.alert(
                'Unable to update favorites',
                'Something went wrong. Please try again.'
            );

        } finally {
            pendingFavorites.current.delete(operationKey);
        }
    }

    // Check favorite

    function isFavorite(recipeId) {
        return favoriteIds.includes(recipeId);
    }

    // Favorite recipes

    const favoriteRecipes = recipes.filter(
        (recipe) => favoriteIds.includes(recipe.id)
    );

    // Provider

    return (
        <RecipesContext.Provider
            value={{
                recipes,
                loading,
                error,
                loadRecipes,
                favoriteIds,
                favoriteRecipes,
                favoritesLoading,
                favoritesError,
                toggleFavorite,
                isFavorite,
            }}
        >
            {children}
        </RecipesContext.Provider>
    );
}

export function useRecipes() {
    const context = useContext(RecipesContext);

    if (!context) {
        throw new Error(
            'useRecipes must be used within RecipesProvider'
        );
    }

    return context;
}