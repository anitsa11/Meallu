import { View, Text, Pressable } from 'react-native';
import { CalendarDays } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';
import { createCalendarStyles } from './calendarStyles';

export default function CalendarHeader({
    selectedDate,
    today,
    isToday,
    goToToday,
}) {
    const { colors } = useTheme();
    const styles = createCalendarStyles(colors);

    const month = selectedDate.toLocaleDateString('en-US', {
        month: 'long',
    });

    const year = selectedDate.getFullYear();

    const todayLabel = today.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
    });

    return (
        <View style={styles.header}>

            <View>
                <Text style={styles.month}>
                    {month}
                </Text>

                <Text style={styles.year}>
                    {year}
                </Text>
            </View>

            <Pressable
                style={styles.todayButton}
                onPress={goToToday}
                accessibilityRole="button"
                accessibilityLabel="Go to today"
            >
                <CalendarDays
                    size={16}
                    color={colors.calendarAccent}
                />

                <Text style={styles.todayText}>
                    {isToday ? 'Today' : `Today, ${todayLabel}`}
                </Text>
            </Pressable>

        </View>
    );
}