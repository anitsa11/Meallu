import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react-native';

// Context

import { useTheme } from '../../theme/ThemeContext';
import { useDiary } from '../../screens/diary/DiaryContext';

// Hooks

import { useMonthCalendar } from '../../hooks/useMonthCalendar';

// Styles

import { createCalendarStyles } from './calendarStyles';

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function MonthCalendar() {
    const { colors } = useTheme();
    const { entries } = useDiary();

    const styles = createCalendarStyles(colors);

    const {
        selectedDate,
        weeks,
        selectDate,
        changeMonth,
        goToToday,
        isCurrentMonth,
        isSelected,
        isToday,
    } = useMonthCalendar();

    const monthName = selectedDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
    });

    // Dates with recorded meals

    const recordedDates = new Set(
        entries.map(entry => entry.date)
    );

    function hasMeals(date) {
        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, '0');

        const day = String(
            date.getDate()
        ).padStart(2, '0');

        const dateKey = `${year}-${month}-${day}`;

        return recordedDates.has(dateKey);
    }

    return (
        <View style={styles.monthContainer}>

            {/* Month header */}

            <View style={styles.monthHeader}>
                <TouchableOpacity onPress={() => changeMonth(-1)}>
                    <ChevronLeft
                        size={24}
                        color={colors.textSecondary}
                    />
                </TouchableOpacity>

                <Text style={styles.monthTitle}>
                    {monthName}
                </Text>

                <TouchableOpacity onPress={() => changeMonth(1)}>
                    <ChevronRight
                        size={24}
                        color={colors.textSecondary}
                    />
                </TouchableOpacity>
            </View>

            {/* Week days */}

            <View style={styles.weekDaysRow}>
                {weekDays.map(day => (
                    <Text key={day} style={styles.weekDayName}>
                        {day}
                    </Text>
                ))}
            </View>

            {/* Calendar dates */}

            {weeks.map((week, index) => (
                <View key={index} style={styles.monthWeek}>
                    {week.map(date => (
                        <TouchableOpacity
                            key={date.toDateString()}
                            onPress={() => selectDate(date)}
                            style={[
                                styles.monthDay,
                                !isCurrentMonth(date) && styles.outsideMonthDay,
                                isToday(date) && styles.todayMonthDay,
                                isSelected(date) && styles.selectedMonthDay,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.monthDayNumber,
                                    !isCurrentMonth(date) && styles.outsideMonthText,
                                    isSelected(date) && styles.selectedDayText,
                                ]}
                            >
                                {date.getDate()}
                            </Text>

                            {/* Meal indicator */}

                            <View
                                style={[
                                    styles.mealDot,
                                    isSelected(date) && styles.selectedMealDot,
                                    !hasMeals(date) && styles.hiddenMealDot,
                                ]}
                            />

                        </TouchableOpacity>
                    ))}
                </View>
            ))}

            {/* Today button */}

            <TouchableOpacity
                style={styles.monthTodayButton}
                onPress={goToToday}
            >
                <CalendarDays
                    size={18}
                    color={colors.calendarAccent}
                />

                <Text style={styles.todayText}>
                    Today
                </Text>
            </TouchableOpacity>

        </View>
    );
}