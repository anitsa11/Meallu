import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import { Utensils } from 'lucide-react-native';

// Theme

import { useTheme } from '../../theme/ThemeContext';

// Styles

import { createNutritionStyles } from './nutritionStyles';

export default function NutritionSummary({
    calories = null,
    protein = null,
    carbs = null,
    fats = null,
    onPress,
}) {
    const { colors } = useTheme();
    const styles = createNutritionStyles(colors);

    // Container

    const Container = onPress
        ? TouchableOpacity
        : View;

    const containerProps = onPress
        ? {
            onPress,
            activeOpacity: 0.8,
            accessibilityRole: 'button',
            accessibilityLabel: 'Open food diary',
        }
        : {};

    // Nutrients

    const nutrients = [
        { label: 'Protein', value: protein },
        { label: 'Carbs', value: carbs },
        { label: 'Fats', value: fats },
    ];

    return (
        <Container
            style={styles.container}
            {...containerProps}
        >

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

        </Container>
    );
}