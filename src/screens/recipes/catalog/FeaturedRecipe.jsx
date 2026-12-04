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

export default function FeaturedRecipe({
    recipe,
    colors,
    styles,
    onPress,
    onFavorite,
}) {
    if (!recipe) return null;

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
                            source={recipe.image}
                            style={styles.featuredImage}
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
                            onPress={() => onFavorite(recipe)}
                        >
                            <Heart
                                size={22}
                                color={colors.primary}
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