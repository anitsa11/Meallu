import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Heart, Clock, Utensils } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import { createRecipeStyles } from './recipeStyles';

export default function RecipeCard({
    title,
    imageUrl,
    duration,
    isFavorite = false,
    onPress,
    onFavoritePress,
}) {
    const { colors } = useTheme();
    const styles = createRecipeStyles(colors);

    return (
        <View style={styles.card}>

            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.8}
            >
                {imageUrl ? (
                    <Image
                        source={{ uri: imageUrl }}
                        style={styles.image}
                        resizeMode="cover"
                    />
                ) : (
                    <View
                        style={[
                            styles.image,
                            styles.imagePlaceholder,
                        ]}
                    >
                        <Utensils
                            size={36}
                            color={colors.primary}
                        />
                    </View>
                )}
            </TouchableOpacity>

            <View style={styles.cardContent}>

                <View style={styles.cardHeader}>

                    <TouchableOpacity
                        style={{ flex: 1 }}
                        onPress={onPress}
                    >
                        <Text
                            style={styles.recipeTitle}
                            numberOfLines={1}
                        >
                            {title}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={onFavoritePress}
                        accessibilityRole="button"
                        accessibilityLabel="Toggle favorite"
                    >
                        <Heart
                            size={20}
                            color={colors.primary}
                            fill={
                                isFavorite
                                    ? colors.primary
                                    : 'none'
                            }
                        />
                    </TouchableOpacity>

                </View>

                <View style={styles.timeContainer}>
                    <Clock
                        size={14}
                        color={colors.textSecondary}
                    />

                    <Text style={styles.timeText}>
                        {duration} min
                    </Text>
                </View>

            </View>

        </View>
    );
}