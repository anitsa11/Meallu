import { View, Text, Pressable } from 'react-native';

// Theme

import { useTheme } from '../../theme/ThemeContext';

// Styles

import { createCalendarStyles } from './calendarStyles';

export default function CalendarDay({
    date,
    isSelected,
    onSelect,
    showDayName = true,
    showMealIndicator = false,
    hasMeals = false,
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

            {/* Day name */}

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

            {/* Day number */}

            <Text
                style={[
                    styles.dayNumber,
                    isSelected && styles.selectedDayText,
                ]}
            >
                {date.getDate()}
            </Text>

            {/* Meal indicator */}

            {showMealIndicator ? (
                <View
                    style={[
                        styles.mealDot,

                        !hasMeals && styles.hiddenMealDot,

                        hasMeals &&
                            isSelected &&
                            styles.selectedMealDot,
                    ]}
                />
            ) : (
                <View
                    style={[
                        styles.dot,
                        isSelected && styles.selectedDot,
                    ]}
                />
            )}

        </Pressable>
    );
}