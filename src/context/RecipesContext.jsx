import { createContext, useContext, useState, useEffect } from 'react';

// Services

import { getAllRecipes } from '../services/recipesService';

const RecipesContext = createContext(null);

export function RecipesProvider({ children }) {

    // States

    const [recipes, setRecipes] = useState([]);
    const [favoriteIds, setFavoriteIds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

    // Favorites

    function toggleFavorite(recipeId) {
        setFavoriteIds((previous) => {
            if (previous.includes(recipeId)) {
                return previous.filter(
                    (id) => id !== recipeId
                );
            }

            return [...previous, recipeId];
        });
    }

    function isFavorite(recipeId) {
        return favoriteIds.includes(recipeId);
    }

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