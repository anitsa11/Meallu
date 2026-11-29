import { StyleSheet } from 'react-native';

export function createCalendarStyles(colors) {
    return StyleSheet.create({

        // Main calendar container
        container: {
            backgroundColor: colors.surface,
            marginHorizontal: 20,
            marginBottom: 32,
            paddingHorizontal: 12,
            paddingTop: 16,
            paddingBottom: 36,
            borderRadius: 24,
        },

        // Calendar header
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
            paddingHorizontal: 4,
        },

        month: {
            fontSize: 24,
            fontWeight: '700',
            color: colors.text,
        },

        year: {
            fontSize: 14,
            color: colors.textSecondary,
            marginTop: 2,
        },

        // Today button
        todayButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.primaryLight,
            paddingHorizontal: 10,
            paddingVertical: 8,
            borderRadius: 12,
            gap: 6,
        },

        todayText: {
            fontSize: 13,
            fontWeight: '500',
            color: colors.calendarAccent,
        },

        // Calendar days
        daysContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
        },

        day: {
            flex: 1,
            height: 76,
            borderRadius: 12,
            backgroundColor: colors.calendarDay,
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
        },

        selectedDay: {
            backgroundColor: colors.primary,
        },

        dayName: {
            fontSize: 12,
            color: colors.textSecondary,
        },

        dayNumber: {
            fontSize: 16,
            fontWeight: '500',
            color: colors.text,
        },

        selectedDayText: {
            color: colors.buttonText,
        },

        // Dot below the date
        dot: {
            width: 5,
            height: 5,
            borderRadius: 3,
            backgroundColor: colors.border,
        },

        selectedDot: {
            backgroundColor: colors.buttonText,
        },

        // Navigation arrows
        arrow: {
            width: 20,
            height: 44,
            alignItems: 'center',
            justifyContent: 'center',
        },

        arrowText: {
            fontSize: 26,
            color: colors.textSecondary,
        },

    });
}