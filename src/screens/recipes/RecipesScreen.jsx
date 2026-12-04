import { useState } from 'react';

import {
    View,
    Text,
    ScrollView,
    Alert,
    TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';

import { createRecipesScreenStyles } from '../../components/recipes/recipesScreenStyles';
import { createCatalogStyles } from './catalog/catalogStyles';

// Header, search and categories

import RecipesHeader from './views/RecipesHeader';
import RecipeSearch from './views/RecipeSearch';
import RecipeCategories from './views/RecipeCategories';

// Catalog components

import FeaturedRecipe from './catalog/FeaturedRecipe';
import PopularRecipes from './catalog/PopularRecipes';
import RecipeGrid from './catalog/RecipeGrid';

// Data

import { RECIPES } from './recipesData';
import { RECIPE_CATEGORIES } from './recipeCategories';

export default function RecipesScreen() {
    const { colors } = useTheme();

    const styles = createRecipesScreenStyles(colors);
    const catalogStyles = createCatalogStyles(colors);

    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showAll, setShowAll] = useState(false);

    // Featured recipe

    const featuredRecipe = RECIPES.find(
        (recipe) => recipe.featured
    );

    // Popular recipes

    const popularRecipes = RECIPES.filter(
        (recipe) => recipe.popular
    );

    // Filter recipes

    const filteredRecipes = RECIPES.filter((recipe) => {
        const matchesCategory =
            selectedCategory === 'all' ||
            recipe.category === selectedCategory;

        const matchesSearch = recipe.title
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const isCatalogVisible =
        showAll ||
        selectedCategory !== 'all' ||
        search.trim() !== '';

    const currentCategory = RECIPE_CATEGORIES.find(
        (category) => category.id === selectedCategory
    );

    // Actions

    function handleFavorites() {
        Alert.alert(
            'Favorite recipes',
            'Coming soon'
        );
    }

    function handleRecipePress(recipe) {
        Alert.alert(
            recipe.title,
            recipe.description
        );
    }

    function handleFavorite(recipe) {
        Alert.alert(
            'Favorite recipes',
            'Coming soon'
        );
    }

    function handleCategoryChange(categoryId) {
        setSelectedCategory(categoryId);
        setShowAll(false);
    }

    function handleBackToOverview() {
        setShowAll(false);
        setSearch('');
        setSelectedCategory('all');
    }

    return (
        <SafeAreaView
            style={styles.container}
            edges={['top', 'left', 'right']}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >

                <RecipesHeader
                    colors={colors}
                    styles={styles}
                    onFavorites={handleFavorites}
                />

                <RecipeSearch
                    value={search}
                    onChangeText={setSearch}
                    colors={colors}
                    styles={styles}
                />

                <RecipeCategories
                    selectedCategory={selectedCategory}
                    onSelectCategory={handleCategoryChange}
                    colors={colors}
                    styles={styles}
                />

                {isCatalogVisible ? (
                    <View style={catalogStyles.recipeSection}>

                        <TouchableOpacity
                            style={catalogStyles.catalogBackButton}
                            onPress={handleBackToOverview}
                        >
                            <ArrowLeft
                                size={18}
                                color={colors.primary}
                            />

                            <Text style={catalogStyles.seeAllText}>
                                Back to overview
                            </Text>
                        </TouchableOpacity>

                        <View style={catalogStyles.recipeSectionHeader}>

                            <Text style={catalogStyles.sectionTitle}>
                                {search.trim()
                                    ? 'Search results'
                                    : selectedCategory === 'all'
                                        ? 'All recipes'
                                        : currentCategory?.title}
                            </Text>

                            <Text style={catalogStyles.recipeDescription}>
                                {filteredRecipes.length} recipes
                            </Text>

                        </View>

                        <RecipeGrid
                            recipes={filteredRecipes}
                            colors={colors}
                            styles={catalogStyles}
                            onPress={handleRecipePress}
                            onFavorite={handleFavorite}
                        />

                    </View>
                ) : (
                    <>
                        <FeaturedRecipe
                            recipe={featuredRecipe}
                            colors={colors}
                            styles={catalogStyles}
                            onPress={handleRecipePress}
                            onFavorite={handleFavorite}
                        />

                        <PopularRecipes
                            recipes={popularRecipes}
                            colors={colors}
                            styles={catalogStyles}
                            onSeeAll={() => setShowAll(true)}
                            onPress={handleRecipePress}
                            onFavorite={handleFavorite}
                        />
                    </>
                )}

            </ScrollView>
        </SafeAreaView>
    );
}