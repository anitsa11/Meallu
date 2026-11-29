import { useCalendarContext } from '../context/CalendarContext';

export function useNutrition() {
    const { selectedDate } = useCalendarContext();

    const year = selectedDate.getFullYear();

    const month = String(
        selectedDate.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        selectedDate.getDate()
    ).padStart(2, '0');

    const dateKey = `${year}-${month}-${day}`;

    return {
        selectedDate,
        dateKey,
        calories: null,
        protein: null,
        carbs: null,
        fats: null,
    };
}