import { View, Text, TouchableOpacity } from 'react-native';
import { ArrowLeft, Heart } from 'lucide-react-native';

export default function FavoritesHeader({
    colors,
    styles,
    onBack,
}) {
    return (
        <View style={styles.header}>

            <View style={styles.headerRow}>

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={onBack}
                >
                    <ArrowLeft
                        size={22}
                        color={colors.primary}
                    />
                </TouchableOpacity>

                <Heart
                    size={26}
                    color={colors.primary}
                />

            </View>

            <Text style={styles.headerTitle}>
                Favorite recipes
            </Text>

            <Text style={styles.headerSubtitle}>
                All your favorite meals in one place.
            </Text>

        </View>
    );
}