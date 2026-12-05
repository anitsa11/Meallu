import { useState, useMemo } from 'react';

// Context

import { useDiary } from '../screens/diary/DiaryContext';

// Calculations

import {
    getWeekRange,
    getMonthRange,
    getEntriesInPeriod,
    getDailyCalories,
    calculateStatistics,
} from '../screens/statistics/statisticsCalculations';

export function useStatistics() {

    // Context

    const { entries, dailyGoal } = useDiary();

    // State

    const [period, setPeriod] = useState('weekly');

    const [selectedDate, setSelectedDate] = useState(
        () => new Date()
    );

    // Period range

    const { start, end } = useMemo(() => {
        return period === 'weekly'
            ? getWeekRange(selectedDate)
            : getMonthRange(selectedDate);
    }, [period, selectedDate]);

    // Filter entries

    const periodEntries = useMemo(() => {
        return getEntriesInPeriod(
            entries,
            start,
            end
        );
    }, [entries, start, end]);

    // Statistics

    const statistics = useMemo(() => {
        return calculateStatistics(periodEntries);
    }, [periodEntries]);

    // Chart data

    const dailyCalories = useMemo(() => {
        return getDailyCalories(
            periodEntries,
            start,
            end
        );
    }, [periodEntries, start, end]);

    // Change period

    function changePeriod(nextPeriod) {
        setPeriod(nextPeriod);
    }

    // Navigate between periods

    function navigatePeriod(amount) {
        setSelectedDate(previousDate => {
            const nextDate = new Date(previousDate);

            if (period === 'weekly') {
                nextDate.setDate(
                    nextDate.getDate() + amount * 7
                );
            } else {
                nextDate.setDate(1);

                nextDate.setMonth(
                    nextDate.getMonth() + amount
                );
            }

            return nextDate;
        });
    }

    function previousPeriod() {
        navigatePeriod(-1);
    }

    function nextPeriod() {
        navigatePeriod(1);
    }

    // Period label

    const periodLabel = period === 'weekly'
        ? `${start.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
        })} – ${end.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        })}`
        : start.toLocaleDateString('en-GB', {
            month: 'long',
            year: 'numeric',
        });

    // Return statistics

    return {
        period,
        selectedDate,
        start,
        end,
        periodLabel,

        dailyGoal,

        totalCalories: statistics.totalCalories,
        averageCalories: statistics.averageCalories,
        activeDays: statistics.activeDays,
        mealsLogged: statistics.mealsLogged,
        mealsBreakdown: statistics.mealsBreakdown,

        dailyCalories,
        totalDays: dailyCalories.length,
        hasEntries: periodEntries.length > 0,

        changePeriod,
        previousPeriod,
        nextPeriod,
    };
}