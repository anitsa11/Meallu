import { StyleSheet } from 'react-native';

export function createGuestHomeStyles(colors) {
    return StyleSheet.create({

        // Greeting

        greeting: {
            marginHorizontal: 20,
            marginTop: 16,
            marginBottom: 20,
        },

        greetingTitle: {
            fontSize: 26,
            fontWeight: '700',
            color: colors.text,
            marginBottom: 6,
        },

        greetingSubtitle: {
            fontSize: 14,
            color: colors.textSecondary,
            lineHeight: 21,
        },

        // Welcome card

        welcomeCard: {
            marginHorizontal: 20,
            backgroundColor: colors.primaryLight,
            borderRadius: 20,
            padding: 20,
            marginBottom: 24,
        },

        welcomeHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            marginBottom: 20,
        },

        welcomeInformation: {
            flex: 1,
        },

        welcomeTitle: {
            fontSize: 21,
            fontWeight: '700',
            color: colors.text,
            marginBottom: 8,
        },

        welcomeDescription: {
            fontSize: 14,
            lineHeight: 21,
            color: colors.textSecondary,
        },

        welcomeIcon: {
            width: 76,
            height: 76,
            borderRadius: 20,
            backgroundColor: colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
        },

        // Register button

        registerButton: {
            backgroundColor: colors.primary,
            borderRadius: 12,
            paddingVertical: 15,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
        },

        registerButtonText: {
            color: colors.buttonText,
            fontSize: 15,
            fontWeight: '600',
        },

        // Login button

        loginButton: {
            alignItems: 'center',
            marginTop: 16,
        },

        loginText: {
            fontSize: 13,
            color: colors.textSecondary,
        },

        loginLink: {
            color: colors.primary,
            fontWeight: '700',
        },

        // Guest menu

        menuContainer: {
            marginHorizontal: 20,
            marginBottom: 24,
        },

        menuTitle: {
            fontSize: 18,
            fontWeight: '700',
            color: colors.text,
            marginBottom: 14,
        },

        menuRow: {
            flexDirection: 'row',
            gap: 12,
        },

        menuCard: {
            flex: 1,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 16,
            padding: 14,
        },

        menuCardHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
        },

        menuIcon: {
            width: 42,
            height: 42,
            borderRadius: 12,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center',
        },

        menuCardTitle: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.text,
        },

        menuCardSubtitle: {
            fontSize: 12,
            color: colors.textSecondary,
            marginTop: 5,
        },
    });
}