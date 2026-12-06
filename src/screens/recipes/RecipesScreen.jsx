import { useState } from 'react';

import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';

// Context

import { useTheme } from '../../theme/ThemeContext';
import { useRecipes } from '../../context/RecipesContext';
import { useAuth } from '../../context/AuthContext';

// Styles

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

import { RECIPE_CATEGORIES } from './recipeCategories';

export default function RecipesScreen({ navigation, route }) {
    const { colors } = useTheme();

    const {
        user,
        loading: authLoading,
    } = useAuth();

    const {
        recipes,
        loading,
        error,
        loadRecipes,
        toggleFavorite,
    } = useRecipes();

    const styles = createRecipesScreenStyles(colors);
    const catalogStyles = createCatalogStyles(colors);

    // Navigation params

    const {
        addToDiary = false,
        selectedDate = null,
        mealType = null,
    } = route.params || {};

    const diaryParams = {
        addToDiary: !!user && addToDiary,
        selectedDate: user ? selectedDate : null,
        mealType: user ? mealType : null,
    };

    // State

    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showAll, setShowAll] = useState(false);

    // Featured recipe

    const featuredRecipe = recipes.find(
        (recipe) => recipe.featured
    ) || recipes[0];

    // Popular recipes

    const popularRecipes = recipes.filter(
        (recipe) => recipe.popular
    );

    // Filter recipes

    const filteredRecipes = recipes.filter((recipe) => {
        const matchesCategory =
            selectedCategory === 'all' ||
            recipe.category === selectedCategory;

        const matchesSearch = recipe.title
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        return matchesCategory && matchesSearch;
    });

    // Catalog visibility

    const isCatalogVisible =
        showAll ||
        selectedCategory !== 'all' ||
        search.trim() !== '';

    const currentCategory = RECIPE_CATEGORIES.find(
        (category) => category.id === selectedCategory
    );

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

    function checkAuthentication() {
        if (authLoading) {
            return false;
        }

        if (!user) {
            Alert.alert(
                'Login required',
                'Log in or create an account to save your favorite recipes.',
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

    // Open favorite recipes

    function handleFavorites() {
        navigation.navigate('FavoriteRecipes', {
            ...diaryParams,
        });
    }

    // Open recipe details

    function handleRecipePress(recipe) {
        navigation.navigate('RecipeDetails', {
            recipeId: recipe.id,
            ...diaryParams,
        });
    }

    // Add or remove favorite recipe

    function handleFavorite(recipe) {
        if (!checkAuthentication()) {
            return;
        }

        toggleFavorite(recipe.id);
    }

    // Change category

    function handleCategoryChange(categoryId) {
        setSelectedCategory(categoryId);
        setShowAll(false);
    }

    // Return to recipes overview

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

            {/* Fixed content */}

            <View style={styles.fixedContent}>

                {/* Header */}

                <RecipesHeader
                    colors={colors}
                    styles={styles}
                    onFavorites={handleFavorites}
                />

                {/* Search */}

                <RecipeSearch
                    value={search}
                    onChangeText={setSearch}
                    colors={colors}
                    styles={styles}
                />

                {/* Categories */}

                <RecipeCategories
                    selectedCategory={selectedCategory}
                    onSelectCategory={handleCategoryChange}
                    colors={colors}
                    styles={styles}
                />

            </View>

            {/* Scrollable content */}

            <ScrollView
                style={styles.scrollArea}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >

                {/* Loading */}

                {loading ? (
                    <View style={catalogStyles.recipeSection}>

                        <ActivityIndicator
                            size="large"
                            color={colors.primary}
                        />

                        <Text style={catalogStyles.recipeDescription}>
                            Loading recipes...
                        </Text>

                    </View>

                ) : error ? (

                    /* Error */

                    <View style={catalogStyles.recipeSection}>

                        <Text style={catalogStyles.sectionTitle}>
                            Unable to load recipes
                        </Text>

                        <Text style={catalogStyles.recipeDescription}>
                            {error}
                        </Text>

                        <TouchableOpacity onPress={loadRecipes}>
                            <Text style={catalogStyles.seeAllText}>
                                Try again
                            </Text>
                        </TouchableOpacity>

                    </View>

                ) : isCatalogVisible ? (

                    /* Full catalog */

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

                        {/* Recipe of the day */}

                        {featuredRecipe && (
                            <FeaturedRecipe
                                recipe={featuredRecipe}
                                colors={colors}
                                styles={catalogStyles}
                                onPress={handleRecipePress}
                                onFavorite={handleFavorite}
                            />
                        )}

                        {/* Popular recipes */}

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