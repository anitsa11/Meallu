import { createContext, useContext, useState } from 'react';

// Data

import { INITIAL_DIARY_ENTRIES } from './diaryData';
import { DEFAULT_DAILY_GOAL } from './diaryConstants';

const DiaryContext = createContext(null);

export function DiaryProvider({ children }) {
    const [entries, setEntries] = useState(
        INITIAL_DIARY_ENTRIES
    );

    const [dailyGoal, setDailyGoal] = useState(
        DEFAULT_DAILY_GOAL
    );

    // Create

    function addFood(food) {
        const newEntry = {
            ...food,
            id: `entry-${Date.now()}-${Math.random()
                .toString(36)
                .slice(2, 10)}`,
        };

        setEntries(previousEntries => [
            ...previousEntries,
            newEntry,
        ]);
    }

    // Update

    function updateFood(id, updatedData) {
        setEntries(previousEntries =>
            previousEntries.map(entry =>
                entry.id === id
                    ? { ...entry, ...updatedData, id: entry.id }
                    : entry
            )
        );
    }

    // Delete

    function deleteFood(id) {
        setEntries(previousEntries =>
            previousEntries.filter(
                entry => entry.id !== id
            )
        );
    }

    // Read

    function getEntriesByDate(date) {
        return entries.filter(
            entry => entry.date === date
        );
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