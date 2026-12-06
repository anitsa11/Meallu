import { StyleSheet } from 'react-native';

export function createLoginRequiredStyles(colors) {
    return StyleSheet.create({

        container: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 28,
            paddingVertical: 24,
        },

        iconContainer: {
            width: 90,
            height: 90,
            borderRadius: 45,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 24,
        },

        title: {
            fontSize: 24,
            fontWeight: '700',
            color: colors.text,
            textAlign: 'center',
            marginBottom: 12,
        },

        description: {
            fontSize: 15,
            color: colors.textSecondary,
            textAlign: 'center',
            lineHeight: 23,
            marginBottom: 30,
        },

        buttonsContainer: {
            width: '100%',
            maxWidth: 340,
            gap: 12,
        },

        loginButton: {
            backgroundColor: colors.primary,
            borderRadius: 14,
            paddingVertical: 16,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10,
        },

        loginButtonText: {
            color: colors.buttonText,
            fontSize: 16,
            fontWeight: '600',
        },

        registerButton: {
            borderWidth: 1,
            borderColor: colors.primary,
            borderRadius: 14,
            paddingVertical: 16,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10,
        },

        registerButtonText: {
            color: colors.primary,
            fontSize: 16,
            fontWeight: '600',
        },

        footerText: {
            color: colors.textSecondary,
            fontSize: 12,
            textAlign: 'center',
            marginTop: 24,
        },
    });
}