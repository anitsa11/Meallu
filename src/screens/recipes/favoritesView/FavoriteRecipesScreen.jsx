import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Context

import { useTheme } from '../../../theme/ThemeContext';
import { useRecipes } from '../../../context/RecipesContext';

// Styles

import { createFavoritesStyles } from './favoritesStyles';
import { createCatalogStyles } from '../catalog/catalogStyles';

// Components

import FavoritesHeader from './FavoritesHeader';
import EmptyFavorites from './EmptyFavorites';
import RecipeGrid from '../catalog/RecipeGrid';

export default function FavoriteRecipesScreen({ navigation, route }) {
    const { colors } = useTheme();

    const {
        favoriteRecipes,
        toggleFavorite,
    } = useRecipes();

    const styles = createFavoritesStyles(colors);
    const catalogStyles = createCatalogStyles(colors);

    // Navigation params

    const {
        addToDiary = false,
        selectedDate = null,
        mealType = null,
    } = route.params || {};

    const diaryParams = {
        addToDiary,
        selectedDate,
        mealType,
    };

    // Open recipe details

    function handleRecipePress(recipe) {
        navigation.navigate('RecipeDetails', {
            recipeId: recipe.id,
            ...diaryParams,
        });
    }

    // Remove recipe from favorites

    function handleFavorite(recipe) {
        toggleFavorite(recipe.id);
    }

    // Return to recipes catalog

    function handleExplore() {
        navigation.navigate('RecipesMain', {
            ...diaryParams,
        });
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

                {/* Header */}

                <FavoritesHeader
                    colors={colors}
                    styles={styles}
                    onBack={() => navigation.goBack()}
                />

                {/* Favorite recipes */}

                {favoriteRecipes.length > 0 ? (
                    <>

                        <View style={styles.sectionHeader}>

                            <Text style={styles.sectionTitle}>
                                Saved recipes
                            </Text>

                            <Text style={styles.recipesCount}>
                                {favoriteRecipes.length}{' '}
                                {favoriteRecipes.length === 1
                                    ? 'recipe'
                                    : 'recipes'}
                            </Text>

                        </View>

                        <RecipeGrid
                            recipes={favoriteRecipes}
                            colors={colors}
                            styles={catalogStyles}
                            onPress={handleRecipePress}
                            onFavorite={handleFavorite}
                        />

                    </>
                ) : (

                    /* Empty favorites */

                    <EmptyFavorites
                        colors={colors}
                        styles={styles}
                        onExplore={handleExplore}
                    />

                )}

            </ScrollView>
        </SafeAreaView>
    );
}