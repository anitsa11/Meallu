import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    serverTimestamp,
} from 'firebase/firestore';

import { db } from '../config/firebase';

import { DEFAULT_DAILY_GOAL } from '../screens/diary/diaryConstants';

// Create user profile

export async function createUserProfile(user) {
    const userRef = doc(db, 'users', user.uid);

    const userSnapshot = await getDoc(userRef);

    if (!userSnapshot.exists()) {
        await setDoc(userRef, {
            name: user.displayName || '',
            email: user.email,
            dailyGoal: DEFAULT_DAILY_GOAL,
            createdAt: serverTimestamp(),
        });
    }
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