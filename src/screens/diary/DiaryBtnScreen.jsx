import { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Context

import { useTheme } from '../../theme/ThemeContext';
import { useDiary } from './DiaryContext';
import { useCalendarContext } from '../../context/CalendarContext';

// Hooks

import { useNutrition } from '../../hooks/useNutrition';

// Styles

import { createFoodDiaryStyles } from '../../components/diary/foodDiaryStyles';

// Components

import DiaryHeader from './DiaryHeader';
import DateSelector from './DateSelector';
import AddFoodModal from './AddFoodModal';
import AddManualFoodModal from './AddManualFoodModal';
import AddRecipeModal from '../recipes/detailsView/AddRecipeModal';

import CaloriesSummary from './nutrition/CaloriesSummary';
import MealSection from './meals/MealSection';

// Constants

import { MEAL_TYPES } from './diaryConstants';

export default function DiaryBtnScreen({ navigation }) {
    const { colors } = useTheme();

    const styles = createFoodDiaryStyles(colors);

    // State

    const [addFoodVisible, setAddFoodVisible] = useState(false);
    const [selectedMealType, setSelectedMealType] = useState('lunch');
    const [editingFood, setEditingFood] = useState(null);

    // Context

    const { deleteFood, updateFood } = useDiary();

    const { setSelectedDate } = useCalendarContext();

    // Nutrition

    const {
        selectedDate,
        dateKey,
        entries: dailyEntries,
        dailyGoal,
        calories,
        protein,
        carbs,
        fats,
        hasMissingNutrition,
    } = useNutrition();

    const totalNutrition = {
        calories,
        protein,
        carbs,
        fats,
        hasMissingNutrition,
    };

    // Date

    function handleDateChange(date) {
        const [year, month, day] = date
            .split('-')
            .map(Number);

        setSelectedDate(
            new Date(year, month - 1, day)
        );
    }

    function formatDateKey(date) {
        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, '0');

        const day = String(
            date.getDate()
        ).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }

    // Add food

    function handleAddFood(mealType) {
        setSelectedMealType(mealType);
        setAddFoodVisible(true);
    }

    function handleCloseModal() {
        setAddFoodVisible(false);
    }

    // Edit food

    function handleEditFood(food) {
        setEditingFood(food);
    }

    function handleCloseEdit() {
        setEditingFood(null);
    }

    // Update recipe

    function handleUpdateRecipe({
        date,
        mealType,
        servings,
    }) {
        if (!editingFood) {
            return;
        }

        updateFood(editingFood.id, {
            date: formatDateKey(date),
            mealType,
            servings,
        });

        setSelectedDate(date);

        handleCloseEdit();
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
                    selectedDate={dateKey}
                    onDateChange={handleDateChange}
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

            {/* Add food modal */}

            <AddFoodModal
                visible={addFoodVisible}
                initialDate={selectedDate}
                initialMealType={selectedMealType}
                navigation={navigation}
                onClose={handleCloseModal}
            />

            {/* Edit recipe modal */}

            {editingFood?.type === 'recipe' && (
                <AddRecipeModal
                    visible={true}
                    recipe={editingFood}
                    initialServings={editingFood.servings}
                    initialDate={
                        new Date(`${editingFood.date}T12:00:00`)
                    }
                    initialMealType={editingFood.mealType}
                    isEditing={true}
                    onClose={handleCloseEdit}
                    onConfirm={handleUpdateRecipe}
                />
            )}

            {/* Edit manual food modal */}

            {editingFood && editingFood.type !== 'recipe' && (
                <AddManualFoodModal
                    visible={true}
                    date={
                        new Date(`${editingFood.date}T12:00:00`)
                    }
                    mealType={editingFood.mealType}
                    editingFood={editingFood}
                    onClose={handleCloseEdit}
                />
            )}

        </SafeAreaView>
    );
}