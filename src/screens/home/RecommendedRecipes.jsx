import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { ChevronRight } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import RecipeCard from '../../components/recipes/RecipeCard';
import { createRecipeStyles } from '../../components/recipes/recipeStyles';

export default function RecommendedRecipes({
    recipes = [],
    onSeeAll,
    onRecipePress,
    onFavoritePress,
}) {
    const navigation = useNavigation();

    const { colors } = useTheme();
    const styles = createRecipeStyles(colors);

    function handleSeeAll() {
        if (onSeeAll) {
            onSeeAll();
        } else {
            navigation.navigate('Recipes');
        }
    }

    return (
        <View style={styles.section}>

            <View style={styles.header}>

                <View>
                    <Text style={styles.sectionTitle}>
                        Discover recipes
                    </Text>

                    <Text style={styles.sectionSubtitle}>
                        Find something delicious
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.seeAllButton}
                    onPress={handleSeeAll}
                    activeOpacity={0.7}
                >
                    <Text style={styles.seeAllText}>
                        See all
                    </Text>

                    <ChevronRight
                        size={16}
                        color={colors.calendarAccent}
                    />
                </TouchableOpacity>

            </View>

            <FlatList
                data={recipes}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.list}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <RecipeCard
                        title={item.title}
                        imageUrl={item.imageUrl}
                        duration={item.duration}
                        isFavorite={item.isFavorite}
                        onPress={() => onRecipePress?.(item)}
                        onFavoritePress={() =>
                            onFavoritePress?.(item)
                        }
                    />
                )}
            />

        </View>
    );
}