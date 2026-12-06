import { StyleSheet } from 'react-native';

export function createNutritionGoalsStyles(colors) {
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
            marginBottom: 20,
        },

        title: {
            fontSize: 22,
            fontWeight: '700',
            color: colors.text,
        },

        goalContainer: {
            alignItems: 'center',
            marginBottom: 24,
        },

        iconContainer: {
            width: 64,
            height: 64,
            borderRadius: 32,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 12,
        },

        description: {
            fontSize: 14,
            color: colors.textSecondary,
            marginBottom: 6,
        },

        currentGoal: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.primary,
        },

        label: {
            fontSize: 15,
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
            marginBottom: 8,
        },

        input: {
            flex: 1,
            fontSize: 18,
            color: colors.text,
            paddingVertical: 14,
        },

        unit: {
            fontSize: 14,
            color: colors.textSecondary,
        },

        error: {
            color: colors.error,
            fontSize: 13,
            marginBottom: 10,
        },

        saveButton: {
            backgroundColor: colors.primary,
            borderRadius: 12,
            paddingVertical: 15,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
            marginTop: 12,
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