
import { StyleSheet } from 'react-native';

export const createFoodDiaryStyles = (colors) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
        },

        content: {
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 24,
            gap: 16,
        },

        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 4,
        },

        headerTitle: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
        },

        iconButton: {
            width: 42,
            height: 42,
            borderRadius: 14,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        dateSelector: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors.surface,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 8,
        },

        dateButton: {
            width: 38,
            height: 38,
            alignItems: 'center',
            justifyContent: 'center',
        },

        dateContent: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
        },

        dateText: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
        },

        sectionTitle: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },

        card: {
            backgroundColor: colors.surface,
            borderRadius: 20,
            padding: 16,
            borderWidth: 1,
            borderColor: colors.border,
        },

        summaryCard: {
            backgroundColor: colors.primaryDark,
            borderRadius: 24,
            padding: 20,
            gap: 16,
        },

        summaryTitle: {
            fontSize: 18,
            fontWeight: '600',
            color: '#FFFFFF',
        },

        summaryValue: {
            fontSize: 30,
            fontWeight: '700',
            color: '#FFFFFF',
        },

        summaryLabel: {
            fontSize: 13,
            color: '#FFFFFF',
            opacity: 0.8,
        },

        mealTitle: {
            fontSize: 17,
            fontWeight: '600',
            color: colors.text,
        },

        secondaryText: {
            fontSize: 13,
            color: colors.textSecondary,
        },

        mealList: {
            gap: 12,
        },

        caloriesCard: {
            backgroundColor: colors.surface,
            borderRadius: 24,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 16,
            gap: 16,
        },

        caloriesRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
        },

        caloriesDetails: {
            flex: 1,
            gap: 8,
        },

        caloriesLabel: {
            fontSize: 13,
            color: colors.textSecondary,
        },

        caloriesValue: {
            fontSize: 22,
            fontWeight: '700',
            color: colors.text,
        },

        separator: {
            height: 1,
            backgroundColor: colors.border,
            marginVertical: 4,
        },

        macroContainer: {
            gap: 8,
        },

        macroHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        macroTitle: {
            fontSize: 14,
            fontWeight: '500',
            color: colors.text,
        },

        macroValue: {
            fontSize: 13,
            color: colors.textSecondary,
        },

        macroTrack: {
            height: 8,
            borderRadius: 4,
            backgroundColor: colors.primaryLight,
            overflow: 'hidden',
        },

        macroFill: {
            height: '100%',
            borderRadius: 4,
        },


        mealCard: {
            backgroundColor: colors.surface,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 16,
            gap: 12,
        },

        mealHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },

        mealIconContainer: {
            width: 46,
            height: 46,
            borderRadius: 14,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        mealDetails: {
            flex: 1,
            gap: 4,
        },

        mealAddButton: {
            width: 36,
            height: 36,
            borderRadius: 12,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
        },

        mealProgressTrack: {
            height: 8,
            flexDirection: 'row',
            backgroundColor: colors.primaryLight,
            borderRadius: 4,
            overflow: 'hidden',
        },

        mealProgressFill: {
            height: '100%',
        },

        mealExpandButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingVertical: 4,
        },

        mealFoodList: {
            borderTopWidth: 1,
            borderTopColor: colors.border,
            paddingTop: 12,
            gap: 12,
        },

        emptyMealText: {
            fontSize: 13,
            color: colors.textSecondary,
            textAlign: 'center',
            paddingVertical: 8,
        },

        mealItemContainer: {
            gap: 8,
        },

        mealItemRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
        },

        foodIconContainer: {
            width: 36,
            height: 36,
            borderRadius: 10,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        foodDetails: {
            flex: 1,
            gap: 3,
        },

        foodName: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.text,
        },

        foodCalories: {
            fontSize: 13,
            fontWeight: '500',
            color: colors.text,
        },

        foodMenuButton: {
            width: 28,
            height: 36,
            alignItems: 'center',
            justifyContent: 'center',
        },

        foodActions: {
            flexDirection: 'row',
            justifyContent: 'flex-end',
            gap: 12,
            paddingVertical: 6,
        },

        foodActionButton: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 10,
            backgroundColor: colors.background,
        },

        foodActionText: {
            fontSize: 13,
            fontWeight: '500',
            color: colors.primary,
        },


    });
