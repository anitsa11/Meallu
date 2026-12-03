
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
    });
