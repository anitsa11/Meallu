import { mapRecipe } from '../utils/recipeMapper';

const BASE_URL = 'https://dummyjson.com/recipes';

export async function getAllRecipes() {
    const response = await fetch(`${BASE_URL}?limit=0`);

    if (!response.ok) {
        throw new Error('Failed to fetch recipes');
    }

    const data = await response.json();

    return data.recipes.map(mapRecipe);
}

export async function getRecipeById(id) {
    const apiId = String(id).replace('api-', '');

    const response = await fetch(`${BASE_URL}/${apiId}`);

    if (!response.ok) {
        throw new Error('Failed to fetch recipe');
    }

    const data = await response.json();

    return mapRecipe(data);
}