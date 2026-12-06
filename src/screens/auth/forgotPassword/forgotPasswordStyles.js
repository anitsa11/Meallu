import { StyleSheet } from 'react-native';

export function createForgotPasswordStyles(colors) {
    return StyleSheet.create({
        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            justifyContent: 'center',
            padding: 24,
        },

        container: {
            backgroundColor: colors.surface,
            borderRadius: 20,
            padding: 20,
        },

        closeButton: {
            alignSelf: 'flex-end',
        },

        iconContainer: {
            width: 68,
            height: 68,
            borderRadius: 34,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
            marginBottom: 16,
        },

        title: {
            fontSize: 22,
            fontWeight: '700',
            color: colors.text,
            textAlign: 'center',
            marginBottom: 10,
        },

        description: {
            fontSize: 14,
            color: colors.textSecondary,
            textAlign: 'center',
            lineHeight: 21,
            marginBottom: 24,
        },

        label: {
            fontSize: 14,
            fontWeight: '500',
            color: colors.text,
            marginBottom: 8,
        },

        inputContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 12,
            paddingHorizontal: 14,
            gap: 10,
            marginBottom: 10,
        },

        input: {
            flex: 1,
            fontSize: 15,
            color: colors.text,
            paddingVertical: 14,
        },

        error: {
            fontSize: 13,
            color: colors.error,
            marginBottom: 10,
        },

        sendButton: {
            backgroundColor: colors.primary,
            borderRadius: 12,
            paddingVertical: 15,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
            marginTop: 10,
        },

        sendButtonText: {
            fontSize: 16,
            fontWeight: '600',
            color: colors.buttonText,
        },

        disabledButton: {
            opacity: 0.6,
        },

        backButton: {
            alignItems: 'center',
            marginTop: 18,
        },

        backButtonText: {
            fontSize: 14,
            fontWeight: '500',
            color: colors.primary,
        },
    });
}