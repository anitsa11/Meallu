import { useState, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    Alert,
    ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { NotebookPen } from 'lucide-react-native';

// Context

import { useTheme } from '../../theme/ThemeContext';
import { useDiary } from './DiaryContext';
import { useCalendarContext } from '../../context/CalendarContext';
import { useAuth } from '../../context/AuthContext';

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

import LoginRequired from '../../components/auth/guest/LoginRequired';

// Constants

import { MEAL_TYPES } from './diaryConstants';

export default function DiaryBtnScreen({ navigation }) {
    const { colors } = useTheme();

    const styles = createFoodDiaryStyles(colors);

    // State

    const [addFoodVisible, setAddFoodVisible] = useState(false);
    const [selectedMealType, setSelectedMealType] = useState('lunch');
    const [editingFood, setEditingFood] = useState(null);

    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    // Context

    const {
        user,
        loading: authLoading,
    } = useAuth();

    const {
        deleteFood,
        updateFood,
        loading,
        error,
    } = useDiary();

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

    // Reset modals when user changes

    useEffect(() => {
        setAddFoodVisible(false);
        setEditingFood(null);
        setSelectedMealType('lunch');
    }, [user?.uid]);

    // Authentication

    function checkAuthentication() {
        if (!user || authLoading) {
            Alert.alert(
                'Login required',
                'Please log in to manage your food diary.'
            );

            return false;
        }

        return true;
    }

    // Login

    function handleLogin() {
        navigation.navigate('Profile', {
            screen: 'Login',
        });
    }

    // Register

    function handleRegister() {
        navigation.navigate('Profile', {
            screen: 'Register',
        });
    }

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
        if (!checkAuthentication()) {
            return;
        }

        setSelectedMealType(mealType);
        setAddFoodVisible(true);
    }

    function handleCloseModal() {
        setAddFoodVisible(false);
    }

    // Edit food

    function handleEditFood(food) {
        if (!checkAuthentication() || isDeleting) {
            return;
        }

        setEditingFood(food);
    }

    function handleCloseEdit() {
        if (!isSaving) {
            setEditingFood(null);
        }
    }

    // Update recipe

    async function handleUpdateRecipe({
        date,
        mealType,
        servings,
    }) {
        if (
            !editingFood ||
            isSaving ||
            !checkAuthentication()
        ) {
            return;
        }

        setIsSaving(true);

        try {
            await updateFood(editingFood.id, {
                date: formatDateKey(date),
                mealType,
                servings,
            });

            setSelectedDate(date);

            setEditingFood(null);

            Alert.alert(
                'Recipe updated',
                'Your changes have been saved.'
            );

        } catch (error) {
            console.error('Recipe update error:', error);

            Alert.alert(
                'Unable to update recipe',
                'Something went wrong. Please try again.'
            );

        } finally {
            setIsSaving(false);
        }
    }

    // Delete food

    async function handleDeleteFood(id) {
        if (isDeleting || !checkAuthentication()) {
            return;
        }

        setIsDeleting(true);

        try {
            await deleteFood(id);

        } catch (error) {
            console.error('Food deletion error:', error);

            Alert.alert(
                'Unable to delete food',
                'Something went wrong. Please try again.'
            );

        } finally {
            setIsDeleting(false);
        }
    }

    // Loading authentication

    if (authLoading) {
        return (
            <SafeAreaView
                style={styles.container}
                edges={['top', 'left', 'right']}
            >
                <View
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <ActivityIndicator
                        size="large"
                        color={colors.primary}
                    />
                </View>

            </SafeAreaView>
        );
    }

    // Guest user

    if (!user) {
        return (
            <SafeAreaView
                style={styles.container}
                edges={['top', 'left', 'right']}
            >
                <View style={{ paddingHorizontal: 20 }}>
                    <DiaryHeader styles={styles} />
                </View>

                <LoginRequired
                    title="Track your nutrition"
                    description="Log in or create an account to record your meals, track calories and manage your daily nutrition."
                    icon={NotebookPen}
                    onLogin={handleLogin}
                    onRegister={handleRegister}
                />

            </SafeAreaView>
        );
    }

    // Registered user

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

                {loading ? (
                    <ActivityIndicator
                        size="large"
                        color={colors.primary}
                        style={{ marginVertical: 30 }}
                    />
                ) : error ? (
                    <Text
                        style={{
                            color: colors.error,
                            textAlign: 'center',
                            marginVertical: 20,
                        }}
                    >
                        Unable to load your food diary.
                    </Text>
                ) : (
                    <>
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
                                    onDelete={handleDeleteFood}
                                />
                            ))}

                        </View>
                    </>
                )}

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
                    isSaving={isSaving}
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