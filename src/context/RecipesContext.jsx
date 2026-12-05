import { createContext, useContext, useState } from 'react';
import { RECIPES } from '../screens/recipes/recipesData';

const RecipesContext = createContext(null);

export function RecipesProvider({ children }) {
    const [favoriteIds, setFavoriteIds] = useState([]);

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

    const favoriteRecipes = RECIPES.filter(
        (recipe) => favoriteIds.includes(recipe.id)
    );

    return (
        <RecipesContext.Provider
            value={{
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