import { StyleSheet } from 'react-native';

export function createNutritionStyles(colors) {
    return StyleSheet.create({
        container: {
            backgroundColor: colors.primaryLight,
            marginHorizontal: 20,
            marginBottom: 24,
            padding: 20,
            borderRadius: 24,
        },

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },

        title: {
            fontSize: 16,
            fontWeight: '600',
            color: colors.calendarAccent,
        },

        calories: {
            fontSize: 30,
            fontWeight: '700',
            color: colors.text,
            marginTop: 8,
        },

        subtitle: {
            fontSize: 13,
            color: colors.textSecondary,
            marginTop: 4,
        },

        iconContainer: {
            width: 52,
            height: 52,
            borderRadius: 26,
            backgroundColor: colors.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },

        divider: {
            height: 1,
            backgroundColor: colors.border,
            marginVertical: 20,
        },

        nutrientsContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },

        nutrient: {
            flex: 1,
            alignItems: 'center',
            gap: 6,
        },

        nutrientValue: {
            fontSize: 20,
            fontWeight: '600',
            color: colors.text,
        },

        nutrientLabel: {
            fontSize: 13,
            color: colors.textSecondary,
        },
    });
}