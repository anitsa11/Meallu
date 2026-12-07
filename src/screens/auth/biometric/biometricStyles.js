import { StyleSheet } from 'react-native';

export function createBiometricStyles(colors) {
    return StyleSheet.create({

        // Screen

        container: {
            flex: 1,
            backgroundColor: colors.background,
            paddingHorizontal: 28
        },

        content: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center'
        },

        // App name

        appName: {
            fontSize: 32,
            fontWeight: '800',
            color: colors.primary,
            marginBottom: 36
        },

        // Biometric icon

        iconContainer: {
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 28
        },

        // Welcome

        title: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
            textAlign: 'center',
            marginBottom: 8
        },

        userName: {
            fontSize: 20,
            fontWeight: '600',
            color: colors.primary,
            textAlign: 'center',
            marginBottom: 12
        },

        description: {
            fontSize: 15,
            lineHeight: 23,
            color: colors.textSecondary,
            textAlign: 'center',
            maxWidth: 280,
            marginBottom: 32
        },

        // Unlock button

        unlockButton: {
            width: '100%',
            maxWidth: 340,
            minHeight: 54,
            backgroundColor: colors.primary,
            borderRadius: 14,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10,
            padding: 16
        },

        unlockText: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.buttonText
        },

        disabledButton: {
            opacity: 0.6
        },

        // Password login

        passwordButton: {
            width: '100%',
            maxWidth: 340,
            minHeight: 54,
            borderWidth: 1,
            borderColor: colors.primary,
            borderRadius: 14,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10,
            padding: 16,
            marginTop: 12
        },

        passwordText: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.primary
        },

        // Footer

        footer: {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
            paddingBottom: 24
        },

        footerText: {
            fontSize: 13,
            color: colors.textSecondary
        }

    });
}