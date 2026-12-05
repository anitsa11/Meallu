import { View, Text, TouchableOpacity } from 'react-native';
import { ArrowLeft, Heart } from 'lucide-react-native';

export default function RecipeDetailsHeader({
    colors,
    styles,
    onBack,
    onFavorite,
    isFavorite = false,
}) {
    return (
        <View style={styles.header}>

            <TouchableOpacity
                style={styles.iconButton}
                onPress={onBack}
            >
                <ArrowLeft
                    size={22}
                    color={colors.primary}
                />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>
                Recipe details
            </Text>

            <TouchableOpacity
                style={styles.iconButton}
                onPress={onFavorite}
                disabled={!onFavorite}
                activeOpacity={0.7}
            >
                <Heart
                    size={22}
                    color={colors.primary}
                    fill={
                        isFavorite
                            ? colors.primary
                            : 'none'
                    }
                />
            </TouchableOpacity>

        </View>
    );
}