import { View, Text, Pressable } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { createCalendarStyles } from './calendarStyles';

export default function CalendarDay({
    date,
    isSelected,
    onSelect,
    showDayName = true,
}) {
    const { colors } = useTheme();
    const styles = createCalendarStyles(colors);

    const dayName = date.toLocaleDateString('en-US', {
        weekday: 'short',
    });

    return (
        <Pressable
            style={[
                styles.day,
                isSelected && styles.selectedDay,
            ]}
            onPress={() => onSelect(date)}
            accessibilityRole="button"
            accessibilityLabel={date.toDateString()}
            accessibilityState={{ selected: isSelected }}
        >
            {showDayName && (
                <Text
                    style={[
                        styles.dayName,
                        isSelected && styles.selectedDayText,
                    ]}
                >
                    {dayName}
                </Text>
            )}

            <Text
                style={[
                    styles.dayNumber,
                    isSelected && styles.selectedDayText,
                ]}
            >
                {date.getDate()}
            </Text>

            <View
                style={[
                    styles.dot,
                    isSelected && styles.selectedDot,
                ]}
            />
        </Pressable>
    );
}