import { StyleSheet } from 'react-native';

export function createCalendarStyles(colors) {
    return StyleSheet.create({

        // Weekly calendar

        container: {
            backgroundColor: colors.surface,
            marginHorizontal: 20,
            marginBottom: 32,
            paddingHorizontal: 12,
            paddingTop: 16,
            paddingBottom: 22,
            borderRadius: 24,
        },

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

        dot: {
            width: 5,
            height: 5,
            borderRadius: 3,
            backgroundColor: colors.border,
        },

        selectedDot: {
            backgroundColor: colors.buttonText,
        },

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


        // Monthly calendar

        monthContainer: {
            backgroundColor: colors.surface,
            marginHorizontal: 20,
            marginBottom: 24,
            padding: 16,
            borderRadius: 24,
        },

        monthHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 24,
        },

        monthTitle: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },

        weekDaysRow: {
            flexDirection: 'row',
            marginBottom: 12,
            gap: 5,
        },

        weekDayName: {
            flex: 1,
            fontSize: 12,
            fontWeight: '500',
            color: colors.textSecondary,
            textAlign: 'center',
        },

        monthWeek: {
            flexDirection: 'row',
            gap: 5,
            marginBottom: 5,
        },

        monthDay: {
            flex: 1,
            height: 44,
            borderRadius: 10,
            backgroundColor: colors.calendarDay,
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
        },

        monthDayNumber: {
            fontSize: 15,
            fontWeight: '500',
            color: colors.text,
        },

        outsideMonthDay: {
            backgroundColor: 'transparent',
        },

        outsideMonthText: {
            color: colors.textSecondary,
            opacity: 0.5,
        },

        todayMonthDay: {
            borderWidth: 1,
            borderColor: colors.primary,
        },

        selectedMonthDay: {
            backgroundColor: colors.primary,
            borderColor: colors.primary,
        },


        // Meal indicators

        mealDot: {
            position: 'absolute',
            bottom: 5,
            width: 5,
            height: 5,
            borderRadius: 3,
            backgroundColor: colors.primary,
            alignSelf: 'center',
        },

        selectedMealDot: {
            backgroundColor: colors.buttonText,
        },

        hiddenMealDot: {
            opacity: 0,
        },


        // Monthly calendar buttons

        monthTodayButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.primaryLight,
            paddingVertical: 12,
            borderRadius: 12,
            marginTop: 16,
            gap: 8,
        },

        screenTitle: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
            marginHorizontal: 20,
            marginTop: 16,
            marginBottom: 24,
        },

        selectedDateTitle: {
            fontSize: 20,
            fontWeight: '600',
            color: colors.text,
            marginHorizontal: 20,
            marginBottom: 16,
        },

        diaryButton: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.surface,
            marginHorizontal: 20,
            marginBottom: 24,
            padding: 16,
            borderRadius: 24,
            gap: 12,
        },

        diaryIconContainer: {
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        diaryTextContainer: {
            flex: 1,
        },

        diaryButtonTitle: {
            fontSize: 17,
            fontWeight: '600',
            color: colors.text,
        },

        diaryButtonSubtitle: {
            fontSize: 12,
            color: colors.textSecondary,
            marginTop: 4,
        },

        fullCalendarButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-end',
            marginTop: 20,
            paddingHorizontal: 4,
            gap: 2,
        },

        fullCalendarText: {
            fontSize: 13,
            fontWeight: '600',
            color: colors.calendarAccent,
        },
    });
}