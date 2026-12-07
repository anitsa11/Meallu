jest.mock('lucide-react-native', () => ({
    Sunrise: jest.fn(),
    Sun: jest.fn(),
    Moon: jest.fn(),
    Apple: jest.fn(),
}));

import {
    formatDateKey,
    getWeekRange,
    getMonthRange,
    getEntriesInPeriod,
    calculateTotalCalories,
    calculateActiveDays,
    calculateAverageCalories,
    calculateLoggedMeals,
    getDailyCalories,
    calculateMealsBreakdown,
    calculateStatistics,
} from '../src/screens/statistics/statisticsCalculations';

// Test data

const entries = [
    {
        date: '2026-12-01',
        mealType: 'breakfast',
        type: 'food',
        quantity: 100,
        caloriesPer100g: 200,
    },
    {
        date: '2026-12-01',
        mealType: 'breakfast',
        type: 'food',
        quantity: 100,
        caloriesPer100g: 100,
    },
    {
        date: '2026-12-01',
        mealType: 'lunch',
        type: 'recipe',
        servings: 2,
        caloriesPerServing: 300,
    },
    {
        date: '2026-12-02',
        mealType: 'dinner',
        type: 'food',
        quantity: 200,
        caloriesPer100g: 150,
    },
];

// Format date

describe('formatDateKey', () => {
    test('formats a date correctly', () => {
        expect(
            formatDateKey(new Date(2026, 11, 1))
        ).toBe('2026-12-01');
    });
});

// Weekly period

describe('getWeekRange', () => {
    test('returns Monday and Sunday of the selected week', () => {
        const { start, end } = getWeekRange(
            new Date(2026, 11, 2)
        );

        expect(formatDateKey(start)).toBe('2026-11-30');
        expect(formatDateKey(end)).toBe('2026-12-06');
    });

    test('calculates the correct week for Sunday', () => {
        const { start, end } = getWeekRange(
            new Date(2026, 11, 6)
        );

        expect(formatDateKey(start)).toBe('2026-11-30');
        expect(formatDateKey(end)).toBe('2026-12-06');
    });
});

// Monthly period

describe('getMonthRange', () => {
    test('returns the first and last day of the month', () => {
        const { start, end } = getMonthRange(
            new Date(2026, 11, 15)
        );

        expect(formatDateKey(start)).toBe('2026-12-01');
        expect(formatDateKey(end)).toBe('2026-12-31');
    });

    test('handles February in a leap year', () => {
        const { end } = getMonthRange(
            new Date(2028, 1, 15)
        );

        expect(formatDateKey(end)).toBe('2028-02-29');
    });
});

// Filter entries

describe('getEntriesInPeriod', () => {
    test('returns only entries within the selected period', () => {
        const result = getEntriesInPeriod(
            entries,
            new Date(2026, 11, 1),
            new Date(2026, 11, 1)
        );

        expect(result).toHaveLength(3);
    });

    test('returns an empty array when no entries match', () => {
        const result = getEntriesInPeriod(
            entries,
            new Date(2026, 11, 5),
            new Date(2026, 11, 6)
        );

        expect(result).toEqual([]);
    });
});

// Total calories

describe('calculateTotalCalories', () => {
    test('calculates total calories', () => {
        expect(calculateTotalCalories(entries)).toBe(1200);
    });

    test('returns zero for empty entries', () => {
        expect(calculateTotalCalories([])).toBe(0);
    });

    test('handles missing calorie information', () => {
        const food = {
            type: 'food',
            quantity: 100,
            caloriesPer100g: null,
        };

        expect(calculateTotalCalories([food])).toBe(0);
    });
});

// Active days

describe('calculateActiveDays', () => {
    test('counts unique days with recorded food', () => {
        expect(calculateActiveDays(entries)).toBe(2);
    });

    test('returns zero for empty entries', () => {
        expect(calculateActiveDays([])).toBe(0);
    });
});

// Average calories

describe('calculateAverageCalories', () => {
    test('calculates average calories per active day', () => {
        expect(calculateAverageCalories(entries)).toBe(600);
    });

    test('returns zero when there are no active days', () => {
        expect(calculateAverageCalories([])).toBe(0);
    });
});

// Logged meals

describe('calculateLoggedMeals', () => {
    test('counts unique meals for each date', () => {
        expect(calculateLoggedMeals(entries)).toBe(3);
    });

    test('returns zero when no meals are recorded', () => {
        expect(calculateLoggedMeals([])).toBe(0);
    });
});

// Daily calories

describe('getDailyCalories', () => {
    test('returns daily calories for the selected period', () => {
        const result = getDailyCalories(
            entries,
            new Date(2026, 11, 1),
            new Date(2026, 11, 3)
        );

        expect(result).toHaveLength(3);

        expect(result[0]).toMatchObject({
            date: '2026-12-01',
            calories: 900,
            hasEntries: true,
        });

        expect(result[1]).toMatchObject({
            date: '2026-12-02',
            calories: 300,
            hasEntries: true,
        });

        expect(result[2]).toMatchObject({
            date: '2026-12-03',
            calories: 0,
            hasEntries: false,
        });
    });
});

// Meal breakdown

describe('calculateMealsBreakdown', () => {
    test('calculates calories and percentages for meals', () => {
        const result = calculateMealsBreakdown(entries);

        const breakfast = result.find(
            meal => meal.id === 'breakfast'
        );

        const lunch = result.find(
            meal => meal.id === 'lunch'
        );

        const dinner = result.find(
            meal => meal.id === 'dinner'
        );

        expect(breakfast.calories).toBe(300);
        expect(breakfast.percentage).toBe(25);

        expect(lunch.calories).toBe(600);
        expect(lunch.percentage).toBe(50);

        expect(dinner.calories).toBe(300);
        expect(dinner.percentage).toBe(25);
    });

    test('returns zero calories for empty entries', () => {
        const result = calculateMealsBreakdown([]);

        result.forEach(meal => {
            expect(meal.calories).toBe(0);
            expect(meal.percentage).toBe(0);
        });
    });
});

// Statistics summary

describe('calculateStatistics', () => {
    test('calculates the complete statistics summary', () => {
        const result = calculateStatistics(entries);

        expect(result).toMatchObject({
            totalCalories: 1200,
            averageCalories: 600,
            activeDays: 2,
            mealsLogged: 3,
        });
    });

    test('returns zero statistics for empty entries', () => {
        const result = calculateStatistics([]);

        expect(result).toMatchObject({
            totalCalories: 0,
            averageCalories: 0,
            activeDays: 0,
            mealsLogged: 0,
        });
    });
});