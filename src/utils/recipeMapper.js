function getCategory(recipe) {
    const title = recipe.name.toLowerCase();
    const mealTypes = recipe.mealType || [];

    if (/smoothie|juice|drink|shake|lemonade/.test(title)) {
        return 'drinks';
    }

    if (title.includes('salad')) {
        return 'salads';
    }

    if (/soup|broth/.test(title)) {
        return 'soups';
    }

    if (/wrap|sandwich|toast|taco/.test(title)) {
        return 'wraps';
    }

    if (mealTypes.includes('Dessert')) {
        return 'desserts';
    }

    return 'main';
}

export function mapRecipe(recipe) {
    return {
        id: `api-${recipe.id}`,
        title: recipe.name,
        category: getCategory(recipe),
        description: `${recipe.cuisine} cuisine · ${recipe.difficulty}`,

        calories: recipe.caloriesPerServing,
        protein: null,
        carbs: null,
        fats: null,

        time: recipe.prepTimeMinutes + recipe.cookTimeMinutes,
        servings: recipe.servings,

        featured: recipe.rating >= 4.8,
        popular: recipe.rating >= 4.5,

        image: recipe.image,

        ingredients: recipe.ingredients.map((ingredient) => ({
            name: ingredient,
            amount: null,
            unit: '',
        })),

        instructions: recipe.instructions,

        rating: recipe.rating,
        cuisine: recipe.cuisine,
        difficulty: recipe.difficulty,
        mealType: recipe.mealType,
    };
}