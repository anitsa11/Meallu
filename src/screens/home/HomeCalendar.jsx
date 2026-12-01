import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

import { useTheme } from '../../theme/ThemeContext';
import { useCalendar } from '../../hooks/useCalendar';

import CalendarHeader from '../../components/calendar/CalendarHeader';
import CalendarDays from '../../components/calendar/CalendarDays';
import { createCalendarStyles } from '../../components/calendar/calendarStyles';

export default function HomeCalendar() {
    const { colors } = useTheme();
    const styles = createCalendarStyles(colors);
    const navigation = useNavigation();

    const {
        today,
        selectedDate,
        days,
        isToday,
        selectDate,
        changeDay,
        goToToday,
    } = useCalendar();

    function handleOpenCalendar() {
        navigation.navigate('Calendar');
    }

    return (
        <View style={styles.container}>

            <CalendarHeader
                today={today}
                selectedDate={selectedDate}
                isToday={isToday}
                goToToday={goToToday}
            />

            <CalendarDays
                days={days}
                selectedDate={selectedDate}
                selectDate={selectDate}
                changeDay={changeDay}
            />

            <TouchableOpacity
                style={styles.fullCalendarButton}
                onPress={handleOpenCalendar}
                activeOpacity={0.7}
                accessibilityRole="button"
            >
                <Text style={styles.fullCalendarText}>
                    Full calendar
                </Text>

                <ChevronRight
                    size={16}
                    color={colors.calendarAccent}
                />
            </TouchableOpacity>

        </View>
    );
}