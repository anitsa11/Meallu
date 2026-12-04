import { View, Text } from 'react-native';

import CatalogRecipeCard from './CatalogRecipeCard';

export default function RecipeGrid({
    recipes,
    colors,
    styles,
    onPress,
    onFavorite,
}) {
    if (recipes.length === 0) {
        return (
            <View style={styles.emptyRecipes}>

                <Text style={styles.emptyRecipesTitle}>
                    No recipes found
                </Text>

                <Text style={styles.recipeDescription}>
                    Try a different search or category.
                </Text>

            </View>
        );
    }

    return (
        <View style={styles.recipeGrid}>

            {recipes.map((recipe) => (
                <View
                    key={recipe.id}
                    style={styles.recipeGridItem}
                >
                    <CatalogRecipeCard
                        recipe={recipe}
                        colors={colors}
                        styles={styles}
                        onPress={onPress}
                        onFavorite={onFavorite}
                    />
                </View>
            ))}

        </View>
    );
}