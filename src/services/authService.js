import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
    onAuthStateChanged,
    sendPasswordResetEmail,
} from 'firebase/auth';

import { auth } from '../config/firebase';

import {
    createUserProfile,
    updateUserProfile,
} from './userService';

// Register user

export async function registerUser(name, email, password) {
    const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
    );

    await updateProfile(userCredential.user, {
        displayName: name.trim(),
    });

    await initializeUserProfile(userCredential.user);

    return userCredential.user;
}

// Login user

export async function loginUser(email, password) {
    const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
    );

    await initializeUserProfile(userCredential.user);

    return userCredential.user;
}

// Initialize Firestore profile

async function initializeUserProfile(user) {
    try {
        await createUserProfile(user);
    } catch (error) {
        console.error('Firestore profile error:', error);
    }
}

// Update user name

export async function updateUserName(name) {
    const user = auth.currentUser;

    if (!user) {
        throw new Error('Please log in to update your profile.');
    }

    const updatedName = name.trim();

    if (!updatedName) {
        throw new Error('Name is required.');
    }

    await createUserProfile(user);

    // Update Firebase Authentication

    await updateProfile(user, {
        displayName: updatedName,
    });

    // Update Firestore

    await updateUserProfile(user.uid, {
        name: updatedName,
    });

    return user;
}

// Reset password

export async function resetPassword(email) {
    await sendPasswordResetEmail(
        auth,
        email.trim()
    );
}

// Logout user

export async function logoutUser() {
    await signOut(auth);
}

// Listen for authentication changes

export function subscribeToAuth(callback) {
    return onAuthStateChanged(auth, callback);
}