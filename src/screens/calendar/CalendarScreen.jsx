import { ScrollView, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NotebookPen, ChevronRight } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import { useNutrition } from '../../hooks/useNutrition';
import { createCalendarStyles } from '../../components/calendar/calendarStyles';

import MonthCalendar from '../../components/calendar/MonthCalendar';
import NutritionSummary from '../../components/nutrition/NutritionSummary';
import AddDiaryButton from '../../components/diary/AddDiaryButton';

export default function CalendarScreen({ navigation }) {
    const { colors } = useTheme();
    const styles = createCalendarStyles(colors);

    const {
        selectedDate,
        dateKey,
        calories,
        protein,
        carbs,
        fats,
    } = useNutrition();

    const formattedDate = selectedDate.toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    });

    function handleOpenDiary() {
        navigation.navigate('Diary');
    }

    function handleAddDiary() {
        console.log('Add to diary:', dateKey);
    }

    return (
        <SafeAreaView
            edges={['top', 'left', 'right']}
            style={{
                flex: 1,
                backgroundColor: colors.background,
            }}
        >
            <Text style={styles.screenTitle}>
                Calendar
            </Text>

            <ScrollView showsVerticalScrollIndicator={false}>

                <MonthCalendar />

                <Text style={styles.selectedDateTitle}>
                    {formattedDate}
                </Text>

                <NutritionSummary
                    calories={calories}
                    protein={protein}
                    carbs={carbs}
                    fats={fats}
                />

                <TouchableOpacity
                    style={styles.diaryButton}
                    onPress={handleOpenDiary}
                    activeOpacity={0.8}
                >
                    <View style={styles.diaryIconContainer}>
                        <NotebookPen
                            size={24}
                            color={colors.primary}
                        />
                    </View>

                    <View style={styles.diaryTextContainer}>
                        <Text style={styles.diaryButtonTitle}>
                            Food diary
                        </Text>

                        <Text style={styles.diaryButtonSubtitle}>
                            View meals for selected date
                        </Text>
                    </View>

                    <ChevronRight
                        size={22}
                        color={colors.primary}
                    />
                </TouchableOpacity>

                <AddDiaryButton onPress={handleAddDiary} />

            </ScrollView>
        </SafeAreaView>
    );
}