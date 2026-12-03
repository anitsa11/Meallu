
import { View, Text, TouchableOpacity } from 'react-native';

import {
    ChevronLeft,
    ChevronRight,
    CalendarDays,
} from 'lucide-react-native';

export default function DateSelector({
    selectedDate,
    onDateChange,
    colors,
    styles,
}) {
    function changeDate(amount) {
        const date = new Date(`${selectedDate}T12:00:00`);

        date.setDate(date.getDate() + amount);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        onDateChange(`${year}-${month}-${day}`);
    }

    const formattedDate = new Date(
        `${selectedDate}T12:00:00`
    ).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return (
        <View style={styles.dateSelector}>
            <TouchableOpacity
                style={styles.dateButton}
                onPress={() => changeDate(-1)}
            >
                <ChevronLeft size={22} color={colors.text} />
            </TouchableOpacity>

            <View style={styles.dateContent}>
                <CalendarDays
                    size={18}
                    color={colors.primary}
                />

                <Text style={styles.dateText}>
                    {formattedDate}
                </Text>
            </View>

            <TouchableOpacity
                style={styles.dateButton}
                onPress={() => changeDate(1)}
            >
                <ChevronRight size={22} color={colors.text} />
            </TouchableOpacity>
        </View>
    );
}
