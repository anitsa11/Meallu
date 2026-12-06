import {
    createContext,
    useContext,
    useState,
    useEffect,
} from 'react';

// Context

import { useAuth } from '../../context/AuthContext';

// Services

import {
    subscribeToDiary,
    addDiaryEntry,
    updateDiaryEntry,
    deleteDiaryEntry,
} from '../../services/diaryService';

import {
    createUserProfile,
    getUserProfile,
    updateDailyGoal,
} from '../../services/userService';

// Constants

import { DEFAULT_DAILY_GOAL } from './diaryConstants';

const DiaryContext = createContext(null);

export function DiaryProvider({ children }) {
    const { user } = useAuth();

    const userId = user?.uid;

    const [diaryData, setDiaryData] = useState({
        userId: null,
        entries: [],
    });

    const [goalData, setGoalData] = useState({
        userId: null,
        dailyGoal: DEFAULT_DAILY_GOAL,
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const entries = userId && diaryData.userId === userId
        ? diaryData.entries
        : [];

    const dailyGoal = userId && goalData.userId === userId
        ? goalData.dailyGoal
        : DEFAULT_DAILY_GOAL;

    // Load diary

    useEffect(() => {
        setDiaryData({
            userId,
            entries: [],
        });

        setError(null);

        if (!userId) {
            setLoading(false);
            return;
        }

        let active = true;

        setLoading(true);

        const unsubscribe = subscribeToDiary(
            userId,
            (userEntries) => {
                if (!active) return;

                setDiaryData({
                    userId,
                    entries: userEntries,
                });

                setLoading(false);
            },
            (error) => {
                if (!active) return;

                setError(error.message);
                setLoading(false);

                console.error('Diary loading error:', error);
            }
        );

        return () => {
            active = false;
            unsubscribe();
        };
    }, [userId]);

    // Load daily calorie goal

    useEffect(() => {
        setGoalData({
            userId,
            dailyGoal: DEFAULT_DAILY_GOAL,
        });

        if (!userId) return;

        let active = true;

        async function loadDailyGoal() {
            try {
                await createUserProfile(user);

                const profile = await getUserProfile(userId);

                if (active && profile) {
                    setGoalData({
                        userId,
                        dailyGoal:
                            profile.dailyGoal ?? DEFAULT_DAILY_GOAL,
                    });
                }
            } catch (error) {
                console.error('Daily goal loading error:', error);
            }
        }

        loadDailyGoal();

        return () => {
            active = false;
        };
    }, [userId]);

    // Check authentication

    function requireUser() {
        if (!userId) {
            throw new Error('Please log in to continue.');
        }

        return userId;
    }

    // Create

    async function addFood(food) {
        const currentUserId = requireUser();

        return await addDiaryEntry(currentUserId, food);
    }

    // Update

    async function updateFood(id, updatedData) {
        const currentUserId = requireUser();

        await updateDiaryEntry(
            currentUserId,
            id,
            updatedData
        );
    }

    // Delete

    async function deleteFood(id) {
        const currentUserId = requireUser();

        await deleteDiaryEntry(currentUserId, id);
    }

    // Update daily goal

    async function setDailyGoal(newGoal) {
        const currentUserId = requireUser();

        if (!Number.isFinite(newGoal) || newGoal <= 0) {
            throw new Error('Invalid daily calorie goal.');
        }

        await createUserProfile(user);

        await updateDailyGoal(currentUserId, newGoal);

        setGoalData({
            userId: currentUserId,
            dailyGoal: newGoal,
        });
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
                loading,
                error,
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