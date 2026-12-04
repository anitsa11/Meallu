import { View, Text, TouchableOpacity } from 'react-native';
import { Heart } from 'lucide-react-native';

export default function RecipesHeader({
    colors,
    styles,
    onFavorites,
}) {
    return (
        <View style={styles.header}>
            <View style={styles.headerRow}>
                <Text style={styles.headerTitle}>
                    Recipes
                </Text>

                <TouchableOpacity
                    style={styles.favoritesButton}
                    onPress={onFavorites}
                    activeOpacity={0.7}
                >
                    <Heart size={24} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <Text style={styles.headerSubtitle}>
                Discover delicious and healthy recipes.
            </Text>
        </View>
    );
}