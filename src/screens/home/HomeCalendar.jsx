import { View } from 'react-native';

import { useTheme } from '../../theme/ThemeContext';
import { useCalendar } from '../../hooks/useCalendar';

import CalendarHeader from '../../components/calendar/CalendarHeader';
import CalendarDays from '../../components/calendar/CalendarDays';
import { createCalendarStyles } from '../../components/calendar/calendarStyles';

export default function HomeCalendar() {
    const { colors } = useTheme();
    const styles = createCalendarStyles(colors);

    const {
        today,
        selectedDate,
        days,
        isToday,
        selectDate,
        changeDay,
        goToToday,
    } = useCalendar();

    return (
        <View style={styles.container}>

            <CalendarHeader
                selectedDate={selectedDate}
                today={today}
                isToday={isToday}
                goToToday={goToToday}
            />

            <CalendarDays
                days={days}
                selectedDate={selectedDate}
                selectDate={selectDate}
                changeDay={changeDay}
            />

        </View>
    );
}