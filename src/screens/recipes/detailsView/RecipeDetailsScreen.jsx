import { useState, useEffect } from 'react';
import {
    ScrollView,
    Text,
    Alert,
    ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

// Context

import { useTheme } from '../../../theme/ThemeContext';
import { useRecipes } from '../../../context/RecipesContext';
import { useCalendarContext } from '../../../context/CalendarContext';
import { useAuth } from '../../../context/AuthContext';
import { useDiary } from '../../diary/DiaryContext';

// Styles

import { createRecipeDetailsStyles } from './recipeDetailsStyles';

// Data

import { RECIPE_CATEGORIES } from '../recipeCategories';

// Components

import RecipeDetailsHeader from './RecipeDetailsHeader';
import RecipeInformation from './RecipeInformation';
import RecipeNutrition from './RecipeNutrition';
import RecipeIngredients from './RecipeIngredients';
import RecipeInstructions from './RecipeInstructions';
import AddRecipeButton from './AddRecipeButton';
import AddRecipeModal from './AddRecipeModal';

export default function RecipeDetailsScreen({
    navigation,
    route,
}) {
    const { colors } = useTheme();

    const {
        user,
        loading: authLoading,
    } = useAuth();

    const {
        recipes,
        loading,
        error,
        isFavorite,
        toggleFavorite,
    } = useRecipes();

    const {
        selectedDate,
        setSelectedDate,
    } = useCalendarContext();

    const { addFood } = useDiary();

    const styles = createRecipeDetailsStyles(colors);

    // Navigation params

    const {
        recipeId,
        addToDiary = false,
        selectedDate: diaryDate,
        mealType: diaryMealType,
    } = route.params || {};

    const initialDate = addToDiary && diaryDate
        ? new Date(diaryDate)
        : selectedDate;

    const initialMealType = addToDiary && diaryMealType
        ? diaryMealType
        : 'lunch';

    // Recipe

    const recipe = recipes.find(
        (item) => item.id === recipeId
    );

    // State

    const [servings, setServings] = useState(1);

    const [modalVisible, setModalVisible] = useState(false);

    const [isSaving, setIsSaving] = useState(false);

    // Reset modal when user changes

    useEffect(() => {
        setModalVisible(false);
    }, [user?.uid]);

    // Login

    function handleLogin() {
        navigation.getParent()?.navigate('Profile', {
            screen: 'Login',
        });
    }

    // Register

    function handleRegister() {
        navigation.getParent()?.navigate('Profile', {
            screen: 'Register',
        });
    }

    // Authentication required

    function checkAuthentication(message) {
        if (authLoading) {
            return false;
        }

        if (!user) {
            Alert.alert(
                'Login required',
                message,
                [
                    {
                        text: 'Cancel',
                        style: 'cancel',
                    },
                    {
                        text: 'Create account',
                        onPress: handleRegister,
                    },
                    {
                        text: 'Log in',
                        onPress: handleLogin,
                    },
                ]
            );

            return false;
        }

        return true;
    }

    // Loading, error and missing recipe

    if (loading || error || !recipe) {
        return (
            <SafeAreaView style={styles.container}>

                <ScrollView contentContainerStyle={styles.content}>

                    <RecipeDetailsHeader
                        colors={colors}
                        styles={styles}
                        onBack={() => navigation.goBack()}
                    />

                    {loading ? (
                        <ActivityIndicator
                            size="large"
                            color={colors.primary}
                        />
                    ) : (
                        <Text style={styles.description}>
                            {error || 'Recipe not found.'}
                        </Text>
                    )}

                </ScrollView>

            </SafeAreaView>
        );
    }

    // Favorites

    const saved = !!user && isFavorite(recipe.id);

    // Servings

    const originalServings = recipe.servings || 1;

    const multiplier = servings;

    const ingredientMultiplier = servings / originalServings;

    // Category

    const category = RECIPE_CATEGORIES.find(
        (item) => item.id === recipe.category
    );

    // Favorites handler

    function handleFavorite() {
        if (!checkAuthentication(
            'Log in or create an account to save your favorite recipes.'
        )) {
            return;
        }

        toggleFavorite(recipe.id);
    }

    // Modal handlers

    function handleAddToDiary() {
        if (!checkAuthentication(
            'Log in or create an account to add recipes to your food diary.'
        )) {
            return;
        }

        if (!isSaving) {
            setModalVisible(true);
        }
    }

    function handleCloseModal() {
        if (!isSaving) {
            setModalVisible(false);
        }
    }

    // Date formatting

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

    // Add recipe to diary

    async function handleConfirmRecipe({
        date,
        mealType,
        servings,
    }) {
        if (isSaving) {
            return;
        }

        if (!checkAuthentication(
            'Please log in to manage your food diary.'
        )) {
            return;
        }

        setIsSaving(true);

        try {
            await addFood({
                type: 'recipe',

                foodId: recipe.id,

                date: formatDateKey(date),

                mealType,

                name: recipe.title,

                image: recipe.image ?? null,

                servings,

                caloriesPerServing: recipe.calories ?? null,

                proteinPerServing: recipe.protein ?? null,

                carbsPerServing: recipe.carbs ?? null,

                fatsPerServing: recipe.fats ?? null,
            });

            // Synchronize calendar and diary

            setSelectedDate(date);

            setModalVisible(false);

            // Navigation after adding

            if (addToDiary) {
                navigation.reset({
                    index: 0,
                    routes: [
                        {
                            name: 'RecipesMain',
                            params: {
                                addToDiary: false,
                                selectedDate: null,
                                mealType: null,
                            },
                        },
                    ],
                });

                navigation.getParent()?.navigate('Diary');

            } else {
                Alert.alert(
                    'Recipe added',
                    `${recipe.title} has been added to your diary.`
                );
            }

        } catch (error) {
            console.error('Recipe saving error:', error);

            Alert.alert(
                'Unable to save recipe',
                'Something went wrong. Please try again.'
            );

        } finally {
            setIsSaving(false);
        }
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

                <RecipeDetailsHeader
                    colors={colors}
                    styles={styles}
                    isFavorite={saved}
                    onBack={() => navigation.goBack()}
                    onFavorite={handleFavorite}
                />

                <RecipeInformation
                    recipe={recipe}
                    category={category?.title || 'Recipe'}
                    servings={servings}
                    multiplier={multiplier}
                    colors={colors}
                    styles={styles}
                    onAddToDiary={handleAddToDiary}
                />

                <RecipeNutrition
                    recipe={recipe}
                    multiplier={multiplier}
                    colors={colors}
                    styles={styles}
                />

                <RecipeIngredients
                    ingredients={recipe.ingredients}
                    servings={servings}
                    multiplier={ingredientMultiplier}
                    onServingsChange={setServings}
                    colors={colors}
                    styles={styles}
                />

                <RecipeInstructions
                    instructions={recipe.instructions}
                    styles={styles}
                />

                <AddRecipeButton
                    colors={colors}
                    styles={styles}
                    onPress={handleAddToDiary}
                />

            </ScrollView>

            {user && !authLoading && (
                <AddRecipeModal
                    visible={modalVisible}
                    recipe={recipe}
                    initialServings={servings}
                    initialDate={initialDate}
                    initialMealType={initialMealType}
                    isSaving={isSaving}
                    onClose={handleCloseModal}
                    onConfirm={handleConfirmRecipe}
                />
            )}

        </SafeAreaView>
    );
}