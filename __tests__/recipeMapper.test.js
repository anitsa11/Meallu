import { mapRecipe } from '../src/utils/recipeMapper';

// Test data

const recipe = {
    id: 1,
    name: 'Italian Pasta',
    cuisine: 'Italian',
    difficulty: 'Easy',
    caloriesPerServing: 350,
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    servings: 2,
    rating: 4.8,
    image: 'recipe.jpg',
    ingredients: ['Pasta', 'Tomatoes', 'Cheese'],
    instructions: ['Cook pasta', 'Add tomatoes'],
    mealType: ['Dinner'],
};

// Recipe information

describe('mapRecipe', () => {
    test('maps basic recipe information', () => {
        const result = mapRecipe(recipe);

        expect(result).toMatchObject({
            id: 'api-1',
            title: 'Italian Pasta',
            description: 'Italian cuisine · Easy',
            calories: 350,
            servings: 2,
            rating: 4.8,
            cuisine: 'Italian',
            difficulty: 'Easy',
            image: 'recipe.jpg',
        });
    });

    test('calculates total preparation and cooking time', () => {
        expect(mapRecipe(recipe).time).toBe(30);
    });

    test('returns null for unavailable nutrition data', () => {
        const result = mapRecipe(recipe);

        expect(result.protein).toBeNull();
        expect(result.carbs).toBeNull();
        expect(result.fats).toBeNull();
    });

    test('maps recipe ingredients correctly', () => {
        expect(mapRecipe(recipe).ingredients).toEqual([
            {
                name: 'Pasta',
                amount: null,
                unit: '',
            },
            {
                name: 'Tomatoes',
                amount: null,
                unit: '',
            },
            {
                name: 'Cheese',
                amount: null,
                unit: '',
            },
        ]);
    });

    test('preserves recipe instructions', () => {
        expect(mapRecipe(recipe).instructions).toEqual([
            'Cook pasta',
            'Add tomatoes',
        ]);
    });
});

// Recipe categories

describe('Recipe categories', () => {
    test('categorizes drinks correctly', () => {
        expect(mapRecipe({
            ...recipe,
            name: 'Banana Smoothie',
        }).category).toBe('drinks');
    });

    test('categorizes salads correctly', () => {
        expect(mapRecipe({
            ...recipe,
            name: 'Greek Salad',
        }).category).toBe('salads');
    });

    test('categorizes soups correctly', () => {
        expect(mapRecipe({
            ...recipe,
            name: 'Tomato Soup',
        }).category).toBe('soups');
    });

    test('categorizes wraps correctly', () => {
        expect(mapRecipe({
            ...recipe,
            name: 'Chicken Wrap',
        }).category).toBe('wraps');
    });

    test('categorizes desserts correctly', () => {
        expect(mapRecipe({
            ...recipe,
            name: 'Chocolate Cake',
            mealType: ['Dessert'],
        }).category).toBe('desserts');
    });

    test('categorizes main dishes correctly', () => {
        expect(mapRecipe(recipe).category).toBe('main');
    });

    test('handles missing meal types', () => {
        expect(mapRecipe({
            ...recipe,
            mealType: undefined,
        }).category).toBe('main');
    });
});

// Featured and popular recipes

describe('Recipe ratings', () => {
    test('marks highly rated recipes as featured and popular', () => {
        const result = mapRecipe({
            ...recipe,
            rating: 4.8,
        });

        expect(result.featured).toBe(true);
        expect(result.popular).toBe(true);
    });

    test('marks recipes as popular but not featured', () => {
        const result = mapRecipe({
            ...recipe,
            rating: 4.5,
        });

        expect(result.featured).toBe(false);
        expect(result.popular).toBe(true);
    });

    test('does not mark lower rated recipes as popular or featured', () => {
        const result = mapRecipe({
            ...recipe,
            rating: 4.4,
        });

        expect(result.featured).toBe(false);
        expect(result.popular).toBe(false);
    });
});