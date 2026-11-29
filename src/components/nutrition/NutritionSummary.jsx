import { View, Text } from 'react-native';
import { Utensils } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import { createNutritionStyles } from './nutritionStyles';

export default function NutritionSummary({
    calories = null,
    protein = null,
    carbs = null,
    fats = null,
}) {
    const { colors } = useTheme();
    const styles = createNutritionStyles(colors);

    const nutrients = [
        { label: 'Protein', value: protein },
        { label: 'Carbs', value: carbs },
        { label: 'Fats', value: fats },
    ];

    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>
                        Daily nutrition
                    </Text>

                    <Text style={styles.calories}>
                        {calories ?? '—'} kcal
                    </Text>

                    <Text style={styles.subtitle}>
                        Recorded nutrition
                    </Text>
                </View>

                <View style={styles.iconContainer}>
                    <Utensils
                        size={26}
                        color={colors.buttonText}
                    />
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.nutrientsContainer}>
                {nutrients.map(nutrient => (
                    <View
                        key={nutrient.label}
                        style={styles.nutrient}
                    >
                        <Text style={styles.nutrientValue}>
                            {nutrient.value ?? '—'} g
                        </Text>

                        <Text style={styles.nutrientLabel}>
                            {nutrient.label}
                        </Text>
                    </View>
                ))}
            </View>

        </View>
    );
}