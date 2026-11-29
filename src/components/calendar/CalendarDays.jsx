import { View, Pressable } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import { createCalendarStyles } from './calendarStyles';
import CalendarDay from './CalendarDay';

export default function CalendarDays({
    days,
    selectedDate,
    selectDate,
    changeDay,
}) {
    const { colors } = useTheme();
    const styles = createCalendarStyles(colors);

    return (
        <View style={styles.daysContainer}>

            <Pressable
                style={styles.arrow}
                onPress={() => changeDay(-1)}
                accessibilityRole="button"
                accessibilityLabel="Previous day"
            >
                <ChevronLeft
                    size={22}
                    color={colors.textSecondary}
                />
            </Pressable>

            {days.map(date => (
                <CalendarDay
                    key={date.toDateString()}
                    date={date}
                    isSelected={
                        date.toDateString() ===
                        selectedDate.toDateString()
                    }
                    onSelect={selectDate}
                />
            ))}

            <Pressable
                style={styles.arrow}
                onPress={() => changeDay(1)}
                accessibilityRole="button"
                accessibilityLabel="Next day"
            >
                <ChevronRight
                    size={22}
                    color={colors.textSecondary}
                />
            </Pressable>

        </View>
    );
}