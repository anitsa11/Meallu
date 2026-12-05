// Nutrition per 100 grams

export function calculateNutrient(per100g, quantity) {
    if (per100g == null || quantity == null) {
        return null;
    }

    return (per100g * quantity) / 100;
}

// Nutrition per serving

export function calculateServingNutrient(perServing, servings) {
    if (perServing == null || servings == null) {
        return null;
    }

    return perServing * servings;
}

// Food and recipe nutrition

export function calculateFoodNutrition(food) {
    if (food.type === 'recipe') {
        return {
            calories: calculateServingNutrient(
                food.caloriesPerServing,
                food.servings
            ),
            protein: calculateServingNutrient(
                food.proteinPerServing,
                food.servings
            ),
            carbs: calculateServingNutrient(
                food.carbsPerServing,
                food.servings
            ),
            fats: calculateServingNutrient(
                food.fatsPerServing,
                food.servings
            ),
        };
    }

    return {
        calories: calculateNutrient(
            food.caloriesPer100g,
            food.quantity
        ),
        protein: calculateNutrient(
            food.proteinPer100g,
            food.quantity
        ),
        carbs: calculateNutrient(
            food.carbsPer100g,
            food.quantity
        ),
        fats: calculateNutrient(
            food.fatsPer100g,
            food.quantity
        ),
    };
}

// Total nutrition

export function calculateTotalNutrition(foods) {
    return foods.reduce(
        (total, food) => {
            const nutrition = calculateFoodNutrition(food);

            return {
                calories: total.calories + (nutrition.calories ?? 0),
                protein: total.protein + (nutrition.protein ?? 0),
                carbs: total.carbs + (nutrition.carbs ?? 0),
                fats: total.fats + (nutrition.fats ?? 0),

                hasMissingNutrition:
                    total.hasMissingNutrition ||
                    Object.values(nutrition).some(
                        value => value === null
                    ),
            };
        },
        {
            calories: 0,
            protein: 0,
            carbs: 0,
            fats: 0,
            hasMissingNutrition: false,
        }
    );
}

// Meal goal

export function calculateMealGoal(dailyGoal, percentage) {
    return dailyGoal * percentage;
}

// Progress

export function calculateProgress(consumed, goal) {
    return goal > 0 ? (consumed / goal) * 100 : 0;
}

// Remaining calories

export function calculateRemaining(consumed, goal) {
    return Math.max(goal - consumed, 0);
}

// Exceeded calories

export function calculateExceeded(consumed, goal) {
    return Math.max(consumed - goal, 0);
}