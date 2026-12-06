import {
    collection,
    doc,
    addDoc,
    updateDoc,
    deleteDoc,
    onSnapshot,
} from 'firebase/firestore';

import { db } from '../config/firebase';

// Get diary collection

function getDiaryCollection(userId) {
    return collection(db, 'users', userId, 'diaryEntries');
}

// Listen for diary changes

export function subscribeToDiary(userId, callback, onError) {
    const diaryRef = getDiaryCollection(userId);

    return onSnapshot(
        diaryRef,
        (snapshot) => {
            const entries = snapshot.docs.map(document => ({
                ...document.data(),
                id: document.id,
            }));

            callback(entries);
        },
        onError
    );
}

// Add food

export async function addDiaryEntry(userId, food) {
    const diaryRef = getDiaryCollection(userId);

    const document = await addDoc(diaryRef, food);

    return document.id;
}

// Update food

export async function updateDiaryEntry(userId, entryId, data) {
    const entryRef = doc(
        db,
        'users',
        userId,
        'diaryEntries',
        entryId
    );

    await updateDoc(entryRef, data);
}

// Delete food

export async function deleteDiaryEntry(userId, entryId) {
    const entryRef = doc(
        db,
        'users',
        userId,
        'diaryEntries',
        entryId
    );

    await deleteDoc(entryRef);
}