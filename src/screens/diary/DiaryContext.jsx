
import { createContext, useContext, useState } from 'react';

import { INITIAL_DIARY_ENTRIES } from './diaryData';
import { DEFAULT_DAILY_GOAL } from './diaryConstants';

const DiaryContext = createContext(null);

export function DiaryProvider({ children }) {
    const [entries, setEntries] = useState(INITIAL_DIARY_ENTRIES);

    const [dailyGoal, setDailyGoal] = useState(DEFAULT_DAILY_GOAL);

    function addFood(food) {
        setEntries(previousEntries => [
            ...previousEntries,
            food,
        ]);
    }

    function updateFood(id, updatedData) {
        setEntries(previousEntries =>
            previousEntries.map(entry =>
                entry.id === id
                    ? { ...entry, ...updatedData, id: entry.id }
                    : entry
            )
        );
    }

    function deleteFood(id) {
        setEntries(previousEntries =>
            previousEntries.filter(entry => entry.id !== id)
        );
    }

    function getEntriesByDate(date) {
        return entries.filter(entry => entry.date === date);
    }

    return (
        <DiaryContext.Provider
            value={{
                entries,
                dailyGoal,
                setDailyGoal,
                addFood,
                updateFood,
                deleteFood,
                getEntriesByDate,
            }}
        >
            {children}
        </DiaryContext.Provider>
    );
}

export function useDiary() {
    const context = useContext(DiaryContext);

    if (!context) {
        throw new Error(
            'useDiary must be used within DiaryProvider'
        );
    }

    return context;
}
