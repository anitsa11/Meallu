import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// Services

import {
    getProfilePhoto,
    saveProfilePhoto,
    removeProfilePhoto
} from '../services/profilePhotoService';

export default function useProfilePhoto(userId) {

    const [photoData, setPhotoData] = useState({
        userId: null,
        uri: null
    });

    const [isLoading, setIsLoading] = useState(false);

    const photoUri = photoData.userId === userId
        ? photoData.uri
        : null;

    // Load profile photo

    useEffect(() => {
        try {
            setPhotoData({
                userId,
                uri: userId ? getProfilePhoto(userId) : null
            });
        } catch (error) {
            console.error('Profile photo loading error:', error);
        }
    }, [userId]);

    // Image picker options

    const imageOptions = {
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7
    };

    // Save selected image

    function handleImageResult(result) {
        if (result.canceled || !result.assets?.length) {
            return false;
        }

        const uri = saveProfilePhoto(
            userId,
            result.assets[0].uri
        );

        setPhotoData({ userId, uri });

        return true;
    }

    // Choose from gallery

    async function choosePhoto() {
        if (!userId || isLoading) return false;

        setIsLoading(true);

        try {
            const result =
                await ImagePicker.launchImageLibraryAsync(
                    imageOptions
                );

            return handleImageResult(result);

        } catch (error) {
            Alert.alert(
                'Unable to select photo',
                'Please try again.'
            );

            return false;

        } finally {
            setIsLoading(false);
        }
    }

    // Take a photo

    async function takePhoto() {
        if (!userId || isLoading) return false;

        setIsLoading(true);

        try {
            const permission =
                await ImagePicker.requestCameraPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    'Camera permission required',
                    'Please allow camera access to take a photo.'
                );

                return false;
            }

            const result =
                await ImagePicker.launchCameraAsync(
                    imageOptions
                );

            return handleImageResult(result);

        } catch (error) {
            Alert.alert(
                'Unable to take photo',
                'Please try again.'
            );

            return false;

        } finally {
            setIsLoading(false);
        }
    }

    // Remove photo

    function removePhoto() {
        if (!userId || isLoading) return false;

        try {
            removeProfilePhoto(userId);

            setPhotoData({
                userId,
                uri: null
            });

            return true;

        } catch (error) {
            Alert.alert(
                'Unable to remove photo',
                'Please try again.'
            );

            return false;
        }
    }

    return {
        photoUri,
        isLoading,
        choosePhoto,
        takePhoto,
        removePhoto
    };
}