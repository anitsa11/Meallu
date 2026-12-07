import { useState, useEffect } from 'react';
import { Alert } from 'react-native';

// Services

import {
    getBiometricAvailability,
    isBiometricEnabled,
    enableBiometrics,
    disableBiometrics
} from '../services/biometricService';

export default function useBiometrics(userId) {

    const [availability, setAvailability] = useState({
        available: false,
        fingerprint: false,
        facialRecognition: false
    });

    const [settings, setSettings] = useState({
        userId: null,
        enabled: false
    });

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const enabled = settings.userId === userId
        && settings.enabled;

    // Load biometric settings

    useEffect(() => {
        let active = true;

        async function loadSettings() {
            setIsLoading(true);

            try {
                const deviceAvailability =
                    await getBiometricAvailability();

                const userEnabled = userId
                    ? await isBiometricEnabled(userId)
                    : false;

                if (active) {
                    setAvailability(deviceAvailability);

                    setSettings({
                        userId,
                        enabled: userEnabled
                    });
                }

            } catch (error) {
                console.error(
                    'Biometric settings error:',
                    error
                );

            } finally {
                if (active) {
                    setIsLoading(false);
                }
            }
        }

        loadSettings();

        return () => {
            active = false;
        };

    }, [userId]);

    // Enable biometric authentication

    async function enable() {
        if (!userId || isSaving || isLoading) return false;

        if (!availability.available) {
            Alert.alert(
                'Biometrics unavailable',
                'Set up fingerprint or facial recognition in your device settings.'
            );

            return false;
        }

        setIsSaving(true);

        try {
            const success = await enableBiometrics(userId);

            if (success) {
                setSettings({
                    userId,
                    enabled: true
                });
            }

            return success;

        } catch (error) {
            Alert.alert(
                'Unable to enable biometrics',
                'Please try again.'
            );

            return false;

        } finally {
            setIsSaving(false);
        }
    }

    // Disable biometric authentication

    async function disable() {
        if (!userId || !enabled || isSaving || isLoading) {
            return false;
        }

        setIsSaving(true);

        try {
            await disableBiometrics();

            setSettings({
                userId,
                enabled: false
            });

            return true;

        } catch (error) {
            Alert.alert(
                'Unable to disable biometrics',
                'Please try again.'
            );

            return false;

        } finally {
            setIsSaving(false);
        }
    }

    // Toggle biometric authentication

    async function toggleBiometrics() {
        if (enabled) {
            return await disable();
        }

        return await enable();
    }

    return {
        availability,
        enabled,
        isLoading,
        isSaving,
        enable,
        disable,
        toggleBiometrics
    };
}