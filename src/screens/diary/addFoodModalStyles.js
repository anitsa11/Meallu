import { StyleSheet } from 'react-native';

export function createAddFoodModalStyles(colors) {
    return StyleSheet.create({

        // Modal

        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            justifyContent: 'flex-end',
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
            fontSize: 22,
            fontWeight: '700',
            color: colors.text,
        },

        sectionTitle: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.text,
        },

        // Date selector

        dateRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors.background,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 12,
            gap: 10,
        },

        dateButton: {
            width: 32,
            height: 32,
            borderRadius: 10,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        dateText: {
            flex: 1,
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
            textAlign: 'center',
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

        // Add food options

        optionCard: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.background,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 16,
            padding: 14,
            gap: 12,
        },

        primaryOption: {
            backgroundColor: colors.primaryLight,
            borderColor: colors.primary,
        },

        optionIcon: {
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
        },

        optionContent: {
            flex: 1,
            gap: 4,
        },

        optionTitle: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
        },

        optionSubtitle: {
            fontSize: 12,
            color: colors.textSecondary,
        },

    });
}