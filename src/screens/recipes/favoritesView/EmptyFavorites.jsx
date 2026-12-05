import { View, Text, TouchableOpacity } from 'react-native';
import { Heart, ArrowRight } from 'lucide-react-native';

export default function EmptyFavorites({
    colors,
    styles,
    onExplore,
}) {
    return (
        <View style={styles.emptyContainer}>

            <View style={styles.emptyIcon}>
                <Heart
                    size={42}
                    strokeWidth={1.5}
                    color={colors.primary}
                />
            </View>

            <Text style={styles.emptyTitle}>
                No favorites yet
            </Text>

            <Text style={styles.emptyDescription}>
                Save the recipes you love and find them
                here anytime.
            </Text>

            <TouchableOpacity
                style={styles.exploreButton}
                onPress={onExplore}
                activeOpacity={0.8}
            >
                <Text style={styles.exploreButtonText}>
                    Explore recipes
                </Text>

                <ArrowRight
                    size={20}
                    color={colors.buttonText}
                />
            </TouchableOpacity>

        </View>
    );
}