
import { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/ThemeContext';
import { useDiary } from './DiaryContext';

import { createFoodDiaryStyles } from '../../components/diary/foodDiaryStyles';

import DiaryHeader from './DiaryHeader';
import DateSelector from './DateSelector';

import { MEAL_TYPES } from './diaryConstants';

import {
    calculateTotalNutrition,
    calculateMealGoal,
    calculateRemaining,
    calculateExceeded,
} from './diaryCalculations';

function getTodayDate() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export default function DiaryBtnScreen() {
    const { colors } = useTheme();
    const styles = createFoodDiaryStyles(colors);

    const { dailyGoal, getEntriesByDate } = useDiary();

    const [selectedDate, setSelectedDate] = useState(getTodayDate);

    const dailyEntries = getEntriesByDate(selectedDate);

    const totalNutrition = calculateTotalNutrition(dailyEntries);

    const remaining = calculateRemaining(
        totalNutrition.calories,
        dailyGoal
    );

    const exceeded = calculateExceeded(
        totalNutrition.calories,
        dailyGoal
    );

    return (
        <SafeAreaView
            style={styles.container}
            edges={['top', 'left', 'right']}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <DiaryHeader styles={styles} />

                <DateSelector
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                    colors={colors}
                    styles={styles}
                />

                <View style={styles.summaryCard}>
                    <Text style={styles.summaryTitle}>
                        Daily calories
                    </Text>

                    <Text style={styles.summaryValue}>
                        {Math.round(totalNutrition.calories)} kcal
                    </Text>

                    <Text style={styles.summaryLabel}>
                        Daily goal: {dailyGoal} kcal
                    </Text>

                    <Text style={styles.summaryLabel}>
                        {exceeded > 0
                            ? `Above goal: ${Math.round(exceeded)} kcal`
                            : `Remaining: ${Math.round(remaining)} kcal`}
                    </Text>
                </View>

                <Text style={styles.sectionTitle}>
                    Meals
                </Text>

                <View style={styles.mealList}>
                    {MEAL_TYPES.map(meal => {
                        const mealEntries = dailyEntries.filter(
                            entry => entry.mealType === meal.id
                        );

                        const nutrition =
                            calculateTotalNutrition(mealEntries);

                        const mealGoal = calculateMealGoal(
                            dailyGoal,
                            meal.percentage
                        );

                        const MealIcon = meal.icon;

                        return (
                            <View
                                key={meal.id}
                                style={styles.card}
                            >
                                <View style={styles.header}>
                                    <View style={styles.iconButton}>
                                        <MealIcon
                                            size={22}
                                            color={colors.primary}
                                        />
                                    </View>

                                    <Text style={styles.mealTitle}>
                                        {meal.title}
                                    </Text>

                                    <Text style={styles.secondaryText}>
                                        {Math.round(nutrition.calories)}
                                        {' / '}
                                        {Math.round(mealGoal)} kcal
                                    </Text>
                                </View>

                                <Text style={styles.secondaryText}>
                                    {mealEntries.length} food items
                                </Text>
                            </View>
                        );
                    })}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
