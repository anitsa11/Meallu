import { View, Text } from 'react-native';

export default function RecipeNutrition({
    recipe,
    multiplier,
    colors,
    styles,
}) {
    // Nutrients

    const nutrients = [
        {
            name: 'Protein',
            value: recipe.protein != null
                ? recipe.protein * multiplier
                : null,
            color: colors.success,
        },
        {
            name: 'Carbs',
            value: recipe.carbs != null
                ? recipe.carbs * multiplier
                : null,
            color: colors.warning,
        },
        {
            name: 'Fats',
            value: recipe.fats != null
                ? recipe.fats * multiplier
                : null,
            color: colors.primary,
        },
    ];

    const hasNutritionData = nutrients.every(
        (nutrient) => nutrient.value !== null
    );

    const total = nutrients.reduce(
        (sum, nutrient) => sum + (nutrient.value ?? 0),
        0
    );

    // Additional information

    const additionalInformation = [
        {
            name: 'Cuisine',
            value: recipe.cuisine,
        },
        {
            name: 'Difficulty',
            value: recipe.difficulty,
        },
        {
            name: 'Meal type',
            value: recipe.mealType?.join(', '),
        },
        {
            name: 'Rating',
            value: recipe.rating != null
                ? `${recipe.rating} / 5`
                : null,
        },
    ];

    return (
        <View style={styles.section}>

            <Text style={styles.sectionTitle}>
                Nutrition facts
            </Text>

            <View style={styles.card}>

                <View style={styles.nutrientItem}>

                    <View style={styles.nutrientRow}>

                        <Text style={styles.nutrientName}>
                            Energy
                        </Text>

                        <Text style={styles.nutrientValue}>
                            {Math.round(recipe.calories * multiplier)} kcal
                        </Text>

                    </View>

                </View>

                {nutrients.map((nutrient) => {
                    const percentage = hasNutritionData && total > 0
                        ? nutrient.value / total * 100
                        : 0;

                    return (
                        <View
                            key={nutrient.name}
                            style={styles.nutrientItem}
                        >
                            <View style={styles.nutrientRow}>

                                <Text style={styles.nutrientName}>
                                    {nutrient.name}
                                </Text>

                                <Text style={styles.nutrientValue}>
                                    {nutrient.value !== null
                                        ? `${Math.round(nutrient.value * 10) / 10} g`
                                        : '—'}
                                </Text>

                            </View>

                            <View style={styles.progressTrack}>

                                {hasNutritionData && (
                                    <View
                                        style={[
                                            styles.progressFill,
                                            {
                                                width: `${percentage}%`,
                                                backgroundColor: nutrient.color,
                                            },
                                        ]}
                                    />
                                )}

                            </View>

                        </View>
                    );
                })}

                {!hasNutritionData && (
                    <Text style={styles.description}>
                        Macronutrient information is currently unavailable.
                    </Text>
                )}

            </View>

            <Text style={styles.sectionTitle}>
                Additional information
            </Text>

            <View style={styles.card}>

                {additionalInformation.map((item) => (
                    <View
                        key={item.name}
                        style={styles.nutrientItem}
                    >
                        <View style={styles.nutrientRow}>

                            <Text style={styles.nutrientName}>
                                {item.name}
                            </Text>

                            <Text style={styles.nutrientValue}>
                                {item.value || '—'}
                            </Text>

                        </View>
                    </View>
                ))}

            </View>

        </View>
    );
}