import { View, Text } from 'react-native';

export default function RecipeNutrition({
    recipe,
    multiplier,
    colors,
    styles,
}) {
    const nutrients = [
        {
            name: 'Protein',
            value: recipe.protein * multiplier,
            color: colors.success,
        },
        {
            name: 'Carbs',
            value: recipe.carbs * multiplier,
            color: colors.warning,
        },
        {
            name: 'Fats',
            value: recipe.fats * multiplier,
            color: colors.primary,
        },
    ];

    const total = nutrients.reduce(
        (sum, nutrient) => sum + nutrient.value,
        0
    );

    return (
        <View style={styles.section}>

            <Text style={styles.sectionTitle}>
                Nutrition facts
            </Text>

            <View style={styles.card}>

                {nutrients.map((nutrient) => {
                    const percentage = total > 0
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
                                    {Math.round(nutrient.value * 10) / 10} g
                                </Text>

                            </View>

                            <View style={styles.progressTrack}>
                                <View
                                    style={[
                                        styles.progressFill,
                                        {
                                            width: `${percentage}%`,
                                            backgroundColor: nutrient.color,
                                        },
                                    ]}
                                />
                            </View>

                        </View>
                    );
                })}

            </View>

        </View>
    );
}