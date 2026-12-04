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

export default function CatalogRecipeCard({
    recipe,
    colors,
    styles,
    onPress,
    onFavorite,
}) {
    return (
        <View style={styles.recipeCard}>

            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => onPress(recipe)}
            >
                {recipe.image ? (
                    <Image
                        source={recipe.image}
                        style={styles.catalogImage}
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
                        onPress={() => onFavorite(recipe)}
                    >
                        <Heart
                            size={18}
                            color={colors.primary}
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