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

export default function CatalogRecipeCard({
    recipe,
    colors,
    styles,
    onPress,
}) {
    const { isFavorite, toggleFavorite } = useRecipes();

    const saved = isFavorite(recipe.id);

    return (
        <View style={styles.recipeCard}>

            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => onPress(recipe)}
            >
                {recipe.image ? (
                    <Image
                        source={{ uri: recipe.image }}
                        style={styles.catalogImage}
                        resizeMode="cover"
                    />
                ) : (
                    <View
                        style={[
                            styles.catalogImage,
                            styles.imagePlaceholder,
                        ]}
                    >
                        <Utensils
                            size={30}
                            color={colors.primary}
                        />
                    </View>
                )}
            </TouchableOpacity>

            <View style={styles.catalogContent}>

                <View style={styles.recipeTitleRow}>

                    <TouchableOpacity
                        style={styles.recipeTitleContainer}
                        onPress={() => onPress(recipe)}
                    >
                        <Text
                            style={styles.catalogTitle}
                            numberOfLines={2}
                        >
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
                            size={18}
                            color={colors.primary}
                            fill={
                                saved
                                    ? colors.primary
                                    : 'none'
                            }
                        />
                    </TouchableOpacity>

                </View>

                <View style={styles.recipeMeta}>

                    <View style={styles.recipeMetaItem}>

                        <Flame
                            size={14}
                            color={colors.primary}
                        />

                        <Text style={styles.catalogMetaText}>
                            {recipe.calories} kcal
                        </Text>

                    </View>

                    <View style={styles.recipeMetaItem}>

                        <Clock
                            size={14}
                            color={colors.primary}
                        />

                        <Text style={styles.catalogMetaText}>
                            {recipe.time} min
                        </Text>

                    </View>

                </View>

            </View>

        </View>
    );
}