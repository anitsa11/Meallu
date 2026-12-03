
export function calculateNutrient(per100g, quantity) {
    return (per100g * quantity) / 100;
}

export function calculateFoodNutrition(food) {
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

export function calculateTotalNutrition(foods) {
    return foods.reduce(
        (total, food) => {
            const nutrition = calculateFoodNutrition(food);

            return {
                calories: total.calories + nutrition.calories,
                protein: total.protein + nutrition.protein,
                carbs: total.carbs + nutrition.carbs,
                fats: total.fats + nutrition.fats,
            };
        },
        {
            calories: 0,
            protein: 0,
            carbs: 0,
            fats: 0,
        }
    );
}

export function calculateMealGoal(dailyGoal, percentage) {
    return dailyGoal * percentage;
}

export function calculateProgress(consumed, goal) {
    return goal > 0 ? (consumed / goal) * 100 : 0;
}

export function calculateRemaining(consumed, goal) {
    return Math.max(goal - consumed, 0);
}

export function calculateExceeded(consumed, goal) {
    return Math.max(consumed - goal, 0);
}
