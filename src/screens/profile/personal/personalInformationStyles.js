import { StyleSheet } from 'react-native';

export function createPersonalInformationStyles(colors) {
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

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
        },

        title: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },

        avatarContainer: {
            alignItems: 'center',
            marginBottom: 24,
        },

        avatar: {
            width: 76,
            height: 76,
            borderRadius: 38,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center',
        },

        initials: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.primary,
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
            marginBottom: 16,
            gap: 10,
        },

        input: {
            flex: 1,
            fontSize: 16,
            color: colors.text,
            paddingVertical: 14,
        },

        disabledInput: {
            backgroundColor: colors.background,
        },

        emailText: {
            flex: 1,
            fontSize: 14,
            color: colors.textSecondary,
            paddingVertical: 14,
        },

        error: {
            color: colors.error,
            fontSize: 13,
            marginBottom: 12,
        },

        saveButton: {
            backgroundColor: colors.primary,
            borderRadius: 12,
            paddingVertical: 15,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
            marginTop: 8,
        },

        saveButtonText: {
            color: colors.buttonText,
            fontSize: 16,
            fontWeight: '600',
        },

        disabledButton: {
            opacity: 0.6,
        },
    });
}