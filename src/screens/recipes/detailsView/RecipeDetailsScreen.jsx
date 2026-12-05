import { useState } from 'react';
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

export default function RecipeDetailsScreen({
    navigation,
    route,
}) {
    const { colors } = useTheme();

    const {
        recipes,
        loading,
        error,
        isFavorite,
        toggleFavorite,
    } = useRecipes();

    const styles = createRecipeDetailsStyles(colors);

    // Recipe

    const recipe = recipes.find(
        (item) => item.id === route.params?.recipeId
    );

    // State

    const [servings, setServings] = useState(1);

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

    const saved = isFavorite(recipe.id);

    // Servings

    const originalServings = recipe.servings || 1;

    const multiplier = servings;

    const ingredientMultiplier = servings / originalServings;

    // Category

    const category = RECIPE_CATEGORIES.find(
        (item) => item.id === recipe.category
    );

    function handleFavorite() {
        toggleFavorite(recipe.id);
    }

    function handleAddToDiary() {
        Alert.alert(
            'Add to diary',
            'This feature will be connected later.'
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
                    multiplier={multiplier}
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

        </SafeAreaView>
    );
}