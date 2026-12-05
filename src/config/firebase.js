import { initializeApp, getApp, getApps } from 'firebase/app';

import {
    initializeAuth,
    getAuth,
    getReactNativePersistence,
} from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Firebase configuration

const firebaseConfig = {
    apiKey: "AIzaSyBivi-F5Vg1jCk40J2CMRORdNsfsIn0BLY",
    authDomain: "meallu.firebaseapp.com",
    projectId: "meallu",
    storageBucket: "meallu.firebasestorage.app",
    messagingSenderId: "404575550101",
    appId: "1:404575550101:web:cb1a2f1ea1544807dcf99c",
};

// Initialize Firebase

const app = getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApp();

// Initialize Authentication

let auth;

try {
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
    });
} catch (error) {
    if (error.code !== 'auth/already-initialized') {
        throw error;
    }

    auth = getAuth(app);
}

// Initialize Firestore

const db = getFirestore(app);

export { app, auth, db };