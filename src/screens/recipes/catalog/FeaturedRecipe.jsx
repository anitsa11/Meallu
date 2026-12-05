import {
    View,
    Text,
    Image,
    TouchableOpacity,
} from 'react-native';

import {
    Heart,
    Flame,
    Clock,
    Utensils,
} from 'lucide-react-native';

import { useRecipes } from '../../../context/RecipesContext';

export default function FeaturedRecipe({
    recipe,
    colors,
    styles,
    onPress,
}) {
    const { isFavorite, toggleFavorite } = useRecipes();

    if (!recipe) {
        return null;
    }

    const saved = isFavorite(recipe.id);

    return (
        <View style={styles.recipeSection}>

            <Text style={styles.sectionTitle}>
                Recipe of the day
            </Text>

            <View style={styles.recipeCard}>

                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => onPress(recipe)}
                >
                    {recipe.image ? (
                        <Image
                            source={{ uri: recipe.image }}
                            style={styles.featuredImage}
                            resizeMode="cover"
                        />
                    ) : (
                        <View
                            style={[
                                styles.featuredImage,
                                styles.imagePlaceholder,
                            ]}
                        >
                            <Utensils
                                size={40}
                                color={colors.primary}
                            />
                        </View>
                    )}
                </TouchableOpacity>

                <View style={styles.recipeContent}>

                    <View style={styles.recipeTitleRow}>

                        <TouchableOpacity
                            style={styles.recipeTitleContainer}
                            onPress={() => onPress(recipe)}
                        >
                            <Text style={styles.featuredTitle}>
                                {recipe.title}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => toggleFavorite(recipe.id)}
                            activeOpacity={0.7}
                            accessibilityLabel={
                                saved
                                    ? 'Remove from favorites'
                                    : 'Add to favorites'
                            }
                        >
                            <Heart
                                size={22}
                                color={colors.primary}
                                fill={
                                    saved
                                        ? colors.primary
                                        : 'none'
                                }
                            />
                        </TouchableOpacity>

                    </View>

                    <Text style={styles.recipeDescription}>
                        {recipe.description}
                    </Text>

                    <View style={styles.recipeMeta}>

                        <View style={styles.recipeMetaItem}>
                            <Flame
                                size={16}
                                color={colors.primary}
                            />

                            <Text style={styles.recipeMetaText}>
                                {recipe.calories} kcal
                            </Text>
                        </View>

                        <View style={styles.recipeMetaItem}>
                            <Clock
                                size={16}
                                color={colors.primary}
                            />

                            <Text style={styles.recipeMetaText}>
                                {recipe.time} min
                            </Text>
                        </View>

                    </View>

                </View>

            </View>

        </View>
    );
}