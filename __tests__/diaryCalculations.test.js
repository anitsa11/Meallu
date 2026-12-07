import {
    calculateNutrient,
    calculateServingNutrient,
    calculateFoodNutrition,
    calculateTotalNutrition,
    calculateMealGoal,
    calculateProgress,
    calculateRemaining,
    calculateExceeded,
} from '../src/screens/diary/diaryCalculations';

// Nutrition per 100 grams

describe('calculateNutrient', () => {
    test('calculates nutrition for a given quantity', () => {
        expect(calculateNutrient(200, 150)).toBe(300);
    });

    test('returns null when nutrition data is missing', () => {
        expect(calculateNutrient(null, 150)).toBeNull();
    });
});

// Nutrition per serving

describe('calculateServingNutrient', () => {
    test('calculates nutrition for multiple servings', () => {
        expect(calculateServingNutrient(250, 2)).toBe(500);
    });

    test('returns null when serving data is missing', () => {
        expect(calculateServingNutrient(250, null)).toBeNull();
    });
});

// Food and recipe nutrition

describe('calculateFoodNutrition', () => {
    test('calculates nutrition for manual food', () => {
        const food = {
            type: 'food',
            quantity: 200,
            caloriesPer100g: 100,
            proteinPer100g: 10,
            carbsPer100g: 20,
            fatsPer100g: 5,
        };

        expect(calculateFoodNutrition(food)).toEqual({
            calories: 200,
            protein: 20,
            carbs: 40,
            fats: 10,
        });
    });

    test('calculates nutrition for a recipe', () => {
        const recipe = {
            type: 'recipe',
            servings: 2,
            caloriesPerServing: 300,
            proteinPerServing: 15,
            carbsPerServing: 30,
            fatsPerServing: 10,
        };

        expect(calculateFoodNutrition(recipe)).toEqual({
            calories: 600,
            protein: 30,
            carbs: 60,
            fats: 20,
        });
    });
});

// Total nutrition

describe('calculateTotalNutrition', () => {
    test('calculates total nutrition for multiple foods', () => {
        const foods = [
            {
                type: 'food',
                quantity: 100,
                caloriesPer100g: 200,
                proteinPer100g: 10,
                carbsPer100g: 20,
                fatsPer100g: 5,
            },
            {
                type: 'recipe',
                servings: 2,
                caloriesPerServing: 300,
                proteinPerServing: 15,
                carbsPerServing: 30,
                fatsPerServing: 10,
            },
        ];

        expect(calculateTotalNutrition(foods)).toEqual({
            calories: 800,
            protein: 40,
            carbs: 80,
            fats: 25,
            hasMissingNutrition: false,
        });
    });

    test('returns zero nutrition for an empty diary', () => {
        expect(calculateTotalNutrition([])).toEqual({
            calories: 0,
            protein: 0,
            carbs: 0,
            fats: 0,
            hasMissingNutrition: false,
        });
    });

    test('detects missing nutrition data', () => {
        const foods = [
            {
                type: 'recipe',
                servings: 1,
                caloriesPerServing: 300,
                proteinPerServing: null,
                carbsPerServing: null,
                fatsPerServing: null,
            },
        ];

        expect(calculateTotalNutrition(foods)).toEqual({
            calories: 300,
            protein: 0,
            carbs: 0,
            fats: 0,
            hasMissingNutrition: true,
        });
    });
});

// Meal goal

describe('calculateMealGoal', () => {
    test('calculates the calorie goal for a meal', () => {
        expect(calculateMealGoal(2000, 0.25)).toBe(500);
    });
});

// Progress

describe('calculateProgress', () => {
    test('calculates calorie progress percentage', () => {
        expect(calculateProgress(1000, 2000)).toBe(50);
    });

    test('returns zero when the goal is zero', () => {
        expect(calculateProgress(500, 0)).toBe(0);
    });

    test('allows progress above 100 percent', () => {
        expect(calculateProgress(2500, 2000)).toBe(125);
    });
});

// Remaining calories

describe('calculateRemaining', () => {
    test('calculates remaining calories', () => {
        expect(calculateRemaining(1500, 2000)).toBe(500);
    });

    test('does not return negative remaining calories', () => {
        expect(calculateRemaining(2500, 2000)).toBe(0);
    });
});

// Exceeded calories

describe('calculateExceeded', () => {
    test('calculates exceeded calories', () => {
        expect(calculateExceeded(2500, 2000)).toBe(500);
    });

    test('returns zero when the goal is not exceeded', () => {
        expect(calculateExceeded(1500, 2000)).toBe(0);
    });
});