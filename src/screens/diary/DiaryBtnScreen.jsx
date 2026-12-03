
import { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/ThemeContext';
import { useDiary } from './DiaryContext';

import { createFoodDiaryStyles } from '../../components/diary/foodDiaryStyles';

import DiaryHeader from './DiaryHeader';
import DateSelector from './DateSelector';

import CaloriesSummary from './nutrition/CaloriesSummary';
import MealSection from './meals/MealSection';

import { MEAL_TYPES } from './diaryConstants';
import { calculateTotalNutrition } from './diaryCalculations';

function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export default function DiaryBtnScreen() {
    const { colors } = useTheme();
    const styles = createFoodDiaryStyles(colors);

    const {
        dailyGoal,
        getEntriesByDate,
        deleteFood,
    } = useDiary();

    const [selectedDate, setSelectedDate] = useState(getTodayDate);

    const dailyEntries = getEntriesByDate(selectedDate);

    const totalNutrition = calculateTotalNutrition(dailyEntries);

    function handleAddFood(mealType) {
        Alert.alert(
            'Add food',
            `Add food to ${mealType}`
        );
    }

    function handleEditFood(food) {
        Alert.alert(
            'Edit food',
            food.name
        );
    }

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

                <CaloriesSummary
                    nutrition={totalNutrition}
                    dailyGoal={dailyGoal}
                    colors={colors}
                    styles={styles}
                />

                <Text style={styles.sectionTitle}>
                    Meals
                </Text>

                <View style={styles.mealList}>
                    {MEAL_TYPES.map(meal => (
                        <MealSection
                            key={meal.id}
                            meal={meal}
                            entries={dailyEntries.filter(
                                entry => entry.mealType === meal.id
                            )}
                            dailyGoal={dailyGoal}
                            colors={colors}
                            styles={styles}
                            onAdd={handleAddFood}
                            onEdit={handleEditFood}
                            onDelete={deleteFood}
                        />
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
