import {
    doc,
    getDoc,
    updateDoc,
    runTransaction,
    serverTimestamp,
} from 'firebase/firestore';

import { db } from '../config/firebase';

import { DEFAULT_DAILY_GOAL } from '../screens/diary/diaryConstants';

// Create user profile

export async function createUserProfile(user) {
    const userRef = doc(db, 'users', user.uid);

    await runTransaction(db, async (transaction) => {

        const userSnapshot = await transaction.get(userRef);

        if (!userSnapshot.exists()) {
            transaction.set(userRef, {
                name: user.displayName || '',
                email: user.email,
                dailyGoal: DEFAULT_DAILY_GOAL,
                theme: 'light',
                createdAt: serverTimestamp(),
            });
        }
    });
}

// Get user profile

export async function getUserProfile(userId) {
    const userRef = doc(db, 'users', userId);

    const userSnapshot = await getDoc(userRef);

    if (userSnapshot.exists()) {
        return {
            id: userSnapshot.id,
            ...userSnapshot.data(),
        };
    }

    return null;
}

// Update user profile

export async function updateUserProfile(userId, data) {
    const userRef = doc(db, 'users', userId);

    await updateDoc(userRef, data);
}

// Update daily calorie goal

export async function updateDailyGoal(userId, dailyGoal) {
    const userRef = doc(db, 'users', userId);

    await updateDoc(userRef, {
        dailyGoal,
    });
}

// Update user theme

export async function updateUserTheme(userId, theme) {

    if (!['light', 'medium', 'dark'].includes(theme)) {
        throw new Error('Invalid theme');
    }

    const userRef = doc(db, 'users', userId);

    await updateDoc(userRef, {
        theme,
    });
}