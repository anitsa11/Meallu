import { View, Text } from 'react-native';
import { Circle } from 'lucide-react-native';

import RecipeServings from './RecipeServings';

export default function RecipeIngredients({
    ingredients = [],
    servings,
    multiplier,
    onServingsChange,
    colors,
    styles,
}) {

    // Calculate ingredient amount

    function calculateAmount(amount) {
        if (amount == null) {
            return null;
        }

        return Math.round(amount * multiplier * 100) / 100;
    }

    return (
        <View style={styles.section}>

            <View style={styles.sectionHeader}>

                <Text style={styles.sectionTitle}>
                    Ingredients
                </Text>

                <RecipeServings
                    servings={servings}
                    onChange={onServingsChange}
                    colors={colors}
                    styles={styles}
                />

            </View>

            <View style={styles.card}>

                {ingredients.length === 0 && (
                    <Text style={styles.description}>
                        Ingredients are not available yet.
                    </Text>
                )}

                {ingredients.map((ingredient, index) => {
                    const amount = calculateAmount(ingredient.amount);

                    return (
                        <View
                            key={ingredient.id ?? index}
                            style={styles.nutrientItem}
                        >

                            {index > 0 && (
                                <View style={styles.separator} />
                            )}

                            <View style={styles.ingredientRow}>

                                <Circle
                                    size={8}
                                    color={colors.primary}
                                />

                                <Text style={styles.ingredientName}>
                                    {ingredient.name}
                                </Text>

                                {amount !== null && (
                                    <Text style={styles.ingredientAmount}>
                                        {amount} {ingredient.unit}
                                    </Text>
                                )}

                            </View>

                        </View>
                    );
                })}

            </View>

        </View>
    );
}