import {
    View,
    Text,
    ScrollView,
    ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';
import { useRecipes } from '../../../context/RecipesContext';
import { useAuth } from '../../../context/AuthContext';

// Styles

import { createFavoritesStyles } from './favoritesStyles';
import { createCatalogStyles } from '../catalog/catalogStyles';

// Components

import FavoritesHeader from './FavoritesHeader';
import EmptyFavorites from './EmptyFavorites';
import RecipeGrid from '../catalog/RecipeGrid';

import LoginRequired from '../../../components/auth/guest/LoginRequired';

export default function FavoriteRecipesScreen({ navigation, route }) {
    const { colors } = useTheme();

    const {
        user,
        loading: authLoading,
    } = useAuth();

    const {
        favoriteRecipes,
        toggleFavorite,
        favoritesLoading,
        favoritesError,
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

    // Open recipe details

    function handleRecipePress(recipe) {
        navigation.navigate('RecipeDetails', {
            recipeId: recipe.id,
            ...diaryParams,
        });
    }

    // Remove recipe from favorites

    function handleFavorite(recipe) {
        if (user) {
            toggleFavorite(recipe.id);
        }
    }

    // Return to recipes catalog

    function handleExplore() {
        navigation.navigate('RecipesMain', {
            ...diaryParams,
        });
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

                    <FavoritesHeader
                        colors={colors}
                        styles={styles}
                        onBack={() => navigation.goBack()}
                    />

                </View>

                <LoginRequired
                    title="Save your favorites"
                    description="Log in or create an account to save your favorite recipes and keep them all in one place."
                    icon={Heart}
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

                {/* Header */}

                <FavoritesHeader
                    colors={colors}
                    styles={styles}
                    onBack={() => navigation.goBack()}
                />

                {/* Favorite recipes */}

                {favoritesLoading ? (

                    <ActivityIndicator
                        size="large"
                        color={colors.primary}
                        style={{ marginVertical: 30 }}
                    />

                ) : favoritesError ? (

                    <Text
                        style={{
                            color: colors.error,
                            textAlign: 'center',
                            marginVertical: 20,
                        }}
                    >
                        Unable to load your favorite recipes.
                    </Text>

                ) : favoriteRecipes.length > 0 ? (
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