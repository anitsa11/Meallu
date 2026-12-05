import { calculateFoodNutrition } from '../diary/diaryCalculations';
import { MEAL_TYPES } from '../diary/diaryConstants';

// Format date

export function formatDateKey(date) {
    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Get weekly period

export function getWeekRange(date) {
    const start = new Date(date);

    const day = start.getDay();

    const difference = day === 0 ? -6 : 1 - day;

    start.setDate(start.getDate() + difference);
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);

    end.setDate(start.getDate() + 6);
    end.setHours(23, 59, 59, 999);

    return { start, end };
}

// Get monthly period

export function getMonthRange(date) {
    const start = new Date(
        date.getFullYear(),
        date.getMonth(),
        1
    );

    const end = new Date(
        date.getFullYear(),
        date.getMonth() + 1,
        0,
        23,
        59,
        59,
        999
    );

    return { start, end };
}

// Filter entries by period

export function getEntriesInPeriod(entries, start, end) {
    const startKey = formatDateKey(start);
    const endKey = formatDateKey(end);

    return entries.filter(entry =>
        entry.date >= startKey &&
        entry.date <= endKey
    );
}

// Total calories

export function calculateTotalCalories(entries) {
    return entries.reduce((total, entry) => {
        const nutrition = calculateFoodNutrition(entry);

        return total + (nutrition.calories ?? 0);
    }, 0);
}

// Active days

export function calculateActiveDays(entries) {
    const dates = new Set(
        entries.map(entry => entry.date)
    );

    return dates.size;
}

// Average daily calories

export function calculateAverageCalories(entries) {
    const activeDays = calculateActiveDays(entries);

    if (activeDays === 0) {
        return 0;
    }

    return Math.round(
        calculateTotalCalories(entries) / activeDays
    );
}

// Logged meals

export function calculateLoggedMeals(entries) {
    const meals = new Set(
        entries.map(entry =>
            `${entry.date}-${entry.mealType}`
        )
    );

    return meals.size;
}

// Daily calories for chart

export function getDailyCalories(entries, start, end) {
    const days = [];

    const currentDate = new Date(start);

    while (currentDate <= end) {
        const dateKey = formatDateKey(currentDate);

        const dailyEntries = entries.filter(
            entry => entry.date === dateKey
        );

        days.push({
            date: dateKey,

            label: currentDate.toLocaleDateString(
                'en-GB',
                { weekday: 'short' }
            ),

            day: currentDate.getDate(),

            calories: Math.round(
                calculateTotalCalories(dailyEntries)
            ),

            hasEntries: dailyEntries.length > 0,
        });

        currentDate.setDate(
            currentDate.getDate() + 1
        );
    }

    return days;
}

// Meal breakdown

export function calculateMealsBreakdown(entries) {
    const totalCalories = calculateTotalCalories(entries);

    return MEAL_TYPES.map(meal => {
        const mealEntries = entries.filter(
            entry => entry.mealType === meal.id
        );

        const calories = calculateTotalCalories(mealEntries);

        const percentage = totalCalories > 0
            ? Math.round(
                (calories / totalCalories) * 100
            )
            : 0;

        return {
            id: meal.id,
            title: meal.title,
            icon: meal.icon,
            calories: Math.round(calories),
            percentage,
        };
    });
}

// Statistics summary

export function calculateStatistics(entries) {
    return {
        totalCalories: Math.round(
            calculateTotalCalories(entries)
        ),

        averageCalories: calculateAverageCalories(entries),

        activeDays: calculateActiveDays(entries),

        mealsLogged: calculateLoggedMeals(entries),

        mealsBreakdown: calculateMealsBreakdown(entries),
    };
}