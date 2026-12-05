import { StyleSheet } from 'react-native';

export function createStatisticsStyles(colors) {
    return StyleSheet.create({

        // Main screen

        container: {
            flex: 1,
            backgroundColor: colors.background,
        },

        content: {
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 24,
            gap: 20,
        },

        // Header

        header: {
            gap: 8,
        },

        headerRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },

        backButton: {
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
        },

        headerTitle: {
            flex: 1,
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
        },

        headerSubtitle: {
            fontSize: 14,
            color: colors.textSecondary,
            lineHeight: 21,
        },

        headerIcon: {
            width: 44,
            height: 44,
            borderRadius: 14,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        // Period selection

        periodSection: {
            gap: 16,
        },

        periodTabs: {
            flexDirection: 'row',
            backgroundColor: colors.surface,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 4,
            gap: 4,
        },

        periodButton: {
            flex: 1,
            minHeight: 42,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
        },

        activePeriodButton: {
            backgroundColor: colors.primary,
        },

        periodButtonText: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.textSecondary,
        },

        activePeriodButtonText: {
            color: colors.buttonText,
        },

        // Period navigation

        periodNavigation: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
        },

        navigationButton: {
            width: 36,
            height: 36,
            borderRadius: 12,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        periodLabel: {
            flex: 1,
            fontSize: 14,
            fontWeight: '600',
            color: colors.text,
            textAlign: 'center',
        },

        // Summary cards

        summaryGrid: {
            gap: 12,
        },

        summaryRow: {
            flexDirection: 'row',
            gap: 12,
        },

        summaryCard: {
            flex: 1,
            minWidth: 0,
            backgroundColor: colors.surface,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 14,
            gap: 8,
        },

        summaryIcon: {
            width: 38,
            height: 38,
            borderRadius: 12,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        summaryLabel: {
            fontSize: 12,
            fontWeight: '500',
            color: colors.textSecondary,
        },

        summaryValue: {
            fontSize: 25,
            fontWeight: '700',
            color: colors.text,
        },

        summaryUnit: {
            fontSize: 12,
            color: colors.textSecondary,
        },

        // Sections

        sectionCard: {
            backgroundColor: colors.surface,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 16,
            gap: 16,
        },

        sectionHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        sectionTitle: {
            fontSize: 18,
            fontWeight: '700',
            color: colors.text,
        },

        sectionSubtitle: {
            fontSize: 12,
            color: colors.textSecondary,
        },

        // Calories chart

        chartContainer: {
            width: '100%',
            gap: 12,
        },

        chartScroll: {
            width: '100%',
        },

        chartLegend: {
            flexDirection: 'row',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
        },

        legendItem: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
        },

        legendDot: {
            width: 9,
            height: 9,
            borderRadius: 5,
        },

        legendText: {
            fontSize: 11,
            color: colors.textSecondary,
        },

        // Meals breakdown

        mealsList: {
            gap: 16,
        },

        mealRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },

        mealIcon: {
            width: 38,
            height: 38,
            borderRadius: 12,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        mealContent: {
            flex: 1,
            gap: 8,
        },

        mealHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
        },

        mealName: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.text,
        },

        mealCalories: {
            fontSize: 12,
            color: colors.textSecondary,
        },

        mealProgressTrack: {
            height: 8,
            borderRadius: 4,
            backgroundColor: colors.background,
            overflow: 'hidden',
        },

        mealProgressFill: {
            height: '100%',
            borderRadius: 4,
            backgroundColor: colors.primary,
        },

        mealPercentage: {
            width: 40,
            fontSize: 13,
            fontWeight: '600',
            color: colors.text,
            textAlign: 'right',
        },

        // Empty statistics

        emptyContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 28,
            gap: 12,
        },

        emptyIcon: {
            width: 64,
            height: 64,
            borderRadius: 20,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        emptyTitle: {
            fontSize: 17,
            fontWeight: '600',
            color: colors.text,
            textAlign: 'center',
        },

        emptyText: {
            fontSize: 13,
            color: colors.textSecondary,
            textAlign: 'center',
            lineHeight: 20,
        },

    });
}