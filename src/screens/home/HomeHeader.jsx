import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';

import { Heart } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

// Theme

import { useTheme } from '../../theme/ThemeContext';
import ThemeButton from '../../theme/ThemeButton';

export default function HomeHeader() {
    const { colors } = useTheme();

    const navigation = useNavigation();

    // Favorites navigation

    function handleOpenFavorites() {
        navigation.navigate('Recipes', {
            screen: 'FavoriteRecipes',
            params: {
                addToDiary: false,
                selectedDate: null,
                mealType: null,
            },
        });
    }

    return (
        <View style={styles.header}>

            <Text style={[styles.logo, { color: colors.primary }]}>
                Meallu.
            </Text>

            <View style={styles.actions}>

                <TouchableOpacity
                    onPress={handleOpenFavorites}
                    activeOpacity={0.7}
                    accessibilityRole="button"
                    accessibilityLabel="Favorite recipes"
                >
                    <Heart
                        size={26}
                        color={colors.primary}
                    />
                </TouchableOpacity>

                <ThemeButton />

            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 24,
        paddingHorizontal: 20,
    },

    logo: {
        fontSize: 32,
        fontWeight: '800',
        letterSpacing: -1,
    },

    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },

});