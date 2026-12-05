import { StyleSheet } from 'react-native';

export function createAddRecipeModalStyles(colors) {
    return StyleSheet.create({

        // Modal

        overlay: {
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
        },

        backdrop: {
            flex: 1,
        },

        container: {
            backgroundColor: colors.surface,
            borderTopLeftRadius: 26,
            borderTopRightRadius: 26,
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 32,
            gap: 16,
        },

        handle: {
            width: 36,
            height: 4,
            borderRadius: 2,
            backgroundColor: colors.border,
            alignSelf: 'center',
        },

        // Header

        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        title: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },

        // Rows

        row: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        labelContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
        },

        label: {
            fontSize: 14,
            fontWeight: '500',
            color: colors.textSecondary,
        },

        // Date and servings controls

        controls: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
        },

        controlButton: {
            width: 32,
            height: 32,
            borderRadius: 10,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        disabledButton: {
            opacity: 0.4,
        },

        value: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.text,
            textAlign: 'center',
            minWidth: 24,
        },

        // Meal types

        mealTypes: {
            flexDirection: 'row',
            gap: 6,
        },

        mealButton: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.background,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 12,
            paddingVertical: 12,
            gap: 6,
        },

        selectedMeal: {
            backgroundColor: colors.primaryLight,
            borderColor: colors.primary,
        },

        mealText: {
            fontSize: 11,
            fontWeight: '500',
            color: colors.textSecondary,
        },

        selectedMealText: {
            color: colors.primary,
            fontWeight: '600',
        },

        // Calories

        caloriesRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTopWidth: 1,
            borderTopColor: colors.border,
            paddingTop: 14,
        },

        calories: {
            fontSize: 22,
            fontWeight: '700',
            color: colors.primary,
        },

        // Add button

        addButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.primary,
            borderRadius: 14,
            paddingVertical: 14,
            gap: 8,
        },

        addButtonText: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.buttonText,
        },
    });
}