import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import RecipeGrid from './RecipeGrid';

export default function PopularRecipes({
    recipes,
    colors,
    styles,
    onSeeAll,
    onPress,
    onFavorite,
}) {
    return (
        <View style={styles.recipeSection}>

            <View style={styles.recipeSectionHeader}>

                <Text style={styles.sectionTitle}>
                    Popular recipes
                </Text>

                <TouchableOpacity onPress={onSeeAll}>
                    <Text style={styles.seeAllText}>
                        See all
                    </Text>
                </TouchableOpacity>

            </View>

            <RecipeGrid
                recipes={recipes.slice(0, 6)}
                colors={colors}
                styles={styles}
                onPress={onPress}
                onFavorite={onFavorite}
            />

        </View>
    );
}