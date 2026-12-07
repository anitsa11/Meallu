import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

const BIOMETRIC_KEY = 'meallu_biometric_user';

// Check biometric availability

export async function getBiometricAvailability() {
    const hasHardware =
        await LocalAuthentication.hasHardwareAsync();

    const isEnrolled =
        await LocalAuthentication.isEnrolledAsync();

    const supportedTypes =
        await LocalAuthentication.supportedAuthenticationTypesAsync();

    return {
        available: hasHardware && isEnrolled,

        fingerprint: supportedTypes.includes(
            LocalAuthentication.AuthenticationType.FINGERPRINT
        ),

        facialRecognition: supportedTypes.includes(
            LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION
        )
    };
}

// Authenticate with biometrics

export async function authenticateBiometrics() {
    const result =
        await LocalAuthentication.authenticateAsync({
            promptMessage: 'Unlock Meallu',
            cancelLabel: 'Cancel',
            disableDeviceFallback: true,
            biometricsSecurityLevel: 'strong'
        });

    return result.success;
}

// Get biometric user

export async function getBiometricUser() {
    return await SecureStore.getItemAsync(BIOMETRIC_KEY);
}

// Check biometric settings

export async function isBiometricEnabled(userId) {
    const savedUserId = await getBiometricUser();

    return savedUserId === userId;
}

// Enable biometrics

export async function enableBiometrics(userId) {
    const { available } =
        await getBiometricAvailability();

    if (!available) {
        throw new Error(
            'Biometric authentication is not available.'
        );
    }

    const authenticated = await authenticateBiometrics();

    if (!authenticated) {
        return false;
    }

    await SecureStore.setItemAsync(
        BIOMETRIC_KEY,
        userId
    );

    return true;
}

// Disable biometrics

export async function disableBiometrics() {
    await SecureStore.deleteItemAsync(BIOMETRIC_KEY);
}