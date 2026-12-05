// Context

import { useCalendarContext } from '../context/CalendarContext';
import { useDiary } from '../screens/diary/DiaryContext';

// Calculations

import {
    calculateTotalNutrition,
    calculateRemaining,
    calculateProgress,
    calculateExceeded,
} from '../screens/diary/diaryCalculations';

export function useNutrition() {
    const { selectedDate } = useCalendarContext();

    const {
        dailyGoal,
        getEntriesByDate,
    } = useDiary();

    // Selected date

    const year = selectedDate.getFullYear();

    const month = String(
        selectedDate.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        selectedDate.getDate()
    ).padStart(2, '0');

    const dateKey = `${year}-${month}-${day}`;

    // Daily entries

    const entries = getEntriesByDate(dateKey);

    // Daily nutrition

    const nutrition = calculateTotalNutrition(entries);

    return {
        selectedDate,
        dateKey,
        entries,
        dailyGoal,

        calories: nutrition.calories,
        protein: nutrition.protein,
        carbs: nutrition.carbs,
        fats: nutrition.fats,

        hasMissingNutrition: nutrition.hasMissingNutrition,

        remaining: calculateRemaining(
            nutrition.calories,
            dailyGoal
        ),

        progress: calculateProgress(
            nutrition.calories,
            dailyGoal
        ),

        exceeded: calculateExceeded(
            nutrition.calories,
            dailyGoal
        ),
    };
}