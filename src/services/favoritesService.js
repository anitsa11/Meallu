import {
    collection,
    doc,
    setDoc,
    deleteDoc,
    onSnapshot,
    serverTimestamp,
} from 'firebase/firestore';

import { db } from '../config/firebase';

// Get favorites collection

function getFavoritesCollection(userId) {
    return collection(
        db,
        'users',
        userId,
        'favorites'
    );
}

// Listen for favorites changes

export function subscribeToFavorites(
    userId,
    callback,
    onError
) {
    const favoritesRef = getFavoritesCollection(userId);

    return onSnapshot(
        favoritesRef,
        (snapshot) => {
            const favoriteIds = snapshot.docs.map(
                document => document.id
            );

            callback(favoriteIds);
        },
        onError
    );
}

// Add favorite recipe

export async function addFavorite(userId, recipeId) {
    const favoriteRef = doc(
        db,
        'users',
        userId,
        'favorites',
        recipeId
    );

    await setDoc(favoriteRef, {
        recipeId,
        createdAt: serverTimestamp(),
    });
}

// Remove favorite recipe

export async function removeFavorite(userId, recipeId) {
    const favoriteRef = doc(
        db,
        'users',
        userId,
        'favorites',
        recipeId
    );

    await deleteDoc(favoriteRef);
}