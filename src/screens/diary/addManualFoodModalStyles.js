import { StyleSheet } from 'react-native';

export function createAddManualFoodModalStyles(colors) {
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
            paddingBottom: 24,
            maxHeight: '90%',
        },

        handle: {
            width: 36,
            height: 4,
            borderRadius: 2,
            backgroundColor: colors.border,
            alignSelf: 'center',
            marginBottom: 16,
        },

        // Header

        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 20,
        },

        title: {
            fontSize: 22,
            fontWeight: '700',
            color: colors.text,
        },

        content: {
            gap: 16,
            paddingBottom: 8,
        },

        // Date and meal type

        mealInfo: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors.primaryLight,
            borderRadius: 14,
            padding: 14,
            gap: 10,
        },

        infoItem: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
        },

        infoText: {
            fontSize: 13,
            fontWeight: '600',
            color: colors.primary,
        },

        // Form

        row: {
            flexDirection: 'row',
            gap: 10,
        },

        field: {
            flex: 1,
            minWidth: 0,
            gap: 8,
        },

        label: {
            fontSize: 13,
            fontWeight: '600',
            color: colors.text,
        },

        input: {
            minHeight: 48,
            backgroundColor: colors.background,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 12,
            paddingHorizontal: 12,
            paddingVertical: 10,
            fontSize: 15,
            color: colors.text,
        },

        // Macronutrients

        sectionHeader: {
            gap: 4,
            marginTop: 4,
        },

        sectionTitle: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
        },

        sectionSubtitle: {
            fontSize: 12,
            color: colors.textSecondary,
        },

        // Total calories

        caloriesRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTopWidth: 1,
            borderTopColor: colors.border,
            paddingTop: 16,
            marginTop: 4,
        },

        caloriesValue: {
            fontSize: 24,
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
            minHeight: 52,
            paddingVertical: 14,
            gap: 8,
        },

        addButtonText: {
            fontSize: 16,
            fontWeight: '600',
            color: colors.buttonText,
        },

    });
}