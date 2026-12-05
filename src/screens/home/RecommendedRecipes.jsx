import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { ChevronRight } from 'lucide-react-native';

// Context

import { useTheme } from '../../theme/ThemeContext';
import { useRecipes } from '../../context/RecipesContext';

// Components

import RecipeCard from '../../components/recipes/RecipeCard';

// Styles

import { createRecipeStyles } from '../../components/recipes/recipeStyles';

export default function RecommendedRecipes() {
    const navigation = useNavigation();

    const { colors } = useTheme();

    const {
        recipes,
        loading,
        error,
        isFavorite,
        toggleFavorite,
    } = useRecipes();

    const styles = createRecipeStyles(colors);

    // Recommended recipes

    const recommendedRecipes = [...recipes]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);

    // Navigation handlers

    function handleSeeAll() {
        navigation.navigate('Recipes', {
            screen: 'RecipesMain',
            params: {
                addToDiary: false,
                selectedDate: null,
                mealType: null,
            },
        });
    }

    function handleRecipePress(recipe) {
        navigation.navigate('Recipes', {
            screen: 'RecipeDetails',
            params: {
                recipeId: recipe.id,
                addToDiary: false,
                selectedDate: null,
                mealType: null,
            },
        });
    }

    // Favorites handler

    function handleFavoritePress(recipe) {
        toggleFavorite(recipe.id);
    }

    return (
        <View style={styles.section}>

            <View style={styles.header}>

                <View>
                    <Text style={styles.sectionTitle}>
                        Discover recipes
                    </Text>

                    <Text style={styles.sectionSubtitle}>
                        Find something delicious
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.seeAllButton}
                    onPress={handleSeeAll}
                    activeOpacity={0.7}
                >
                    <Text style={styles.seeAllText}>
                        See all
                    </Text>

                    <ChevronRight
                        size={16}
                        color={colors.calendarAccent}
                    />
                </TouchableOpacity>

            </View>

            {loading ? (
                <ActivityIndicator
                    size="large"
                    color={colors.primary}
                />
            ) : error ? (
                <Text style={styles.sectionSubtitle}>
                    {error}
                </Text>
            ) : recommendedRecipes.length === 0 ? (
                <Text style={styles.sectionSubtitle}>
                    No recipes available.
                </Text>
            ) : (
                <FlatList
                    data={recommendedRecipes}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.list}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={({ item }) => (
                        <RecipeCard
                            title={item.title}
                            imageUrl={item.image}
                            duration={item.time}
                            calories={item.calories}
                            isFavorite={isFavorite(item.id)}
                            onPress={() =>
                                handleRecipePress(item)
                            }
                            onFavoritePress={() =>
                                handleFavoritePress(item)
                            }
                        />
                    )}
                />
            )}

        </View>
    );
}