import { View, Text } from 'react-native';

// Components

import CircularProgress from './CircularProgress';
import MacroProgress from './MacroProgress';

export default function CaloriesSummary({
    nutrition,
    dailyGoal,
    colors,
    styles,
}) {
    // Calories

    const remaining = Math.max(
        dailyGoal - nutrition.calories, 0
    );

    const exceeded = Math.max(
        nutrition.calories - dailyGoal, 0
    );

    // Nutrition availability

    const hasMissingNutrition =
        nutrition.hasMissingNutrition;

    return (
        <View style={styles.caloriesCard}>

            <Text style={styles.sectionTitle}>
                Daily nutrition
            </Text>

            <View style={styles.caloriesRow}>

                <CircularProgress
                    consumed={nutrition.calories}
                    goal={dailyGoal}
                    colors={colors}
                />

                <View style={styles.caloriesDetails}>

                    <Text style={styles.caloriesLabel}>
                        Daily goal
                    </Text>

                    <Text style={styles.caloriesValue}>
                        {dailyGoal} kcal
                    </Text>

                    <View style={styles.separator} />

                    <Text style={styles.caloriesLabel}>
                        {exceeded > 0
                            ? 'Above goal'
                            : 'Remaining'}
                    </Text>

                    <Text style={[
                        styles.caloriesValue,
                        {
                            color: exceeded > 0
                                ? colors.error
                                : colors.primary,
                        },
                    ]}>
                        {Math.round(exceeded || remaining)} kcal
                    </Text>

                </View>

            </View>

            <View style={styles.separator} />

            {/* Macronutrients */}

            <MacroProgress
                title="Protein"
                consumed={
                    hasMissingNutrition
                        ? null
                        : nutrition.protein
                }
                goal={Math.round(dailyGoal * 0.20 / 4)}
                color={colors.success}
                colors={colors}
                styles={styles}
            />

            <MacroProgress
                title="Carbs"
                consumed={
                    hasMissingNutrition
                        ? null
                        : nutrition.carbs
                }
                goal={Math.round(dailyGoal * 0.50 / 4)}
                color={colors.warning}
                colors={colors}
                styles={styles}
            />

            <MacroProgress
                title="Fats"
                consumed={
                    hasMissingNutrition
                        ? null
                        : nutrition.fats
                }
                goal={Math.round(dailyGoal * 0.30 / 9)}
                color={colors.primary}
                colors={colors}
                styles={styles}
            />

            {hasMissingNutrition && (
                <Text style={styles.secondaryText}>
                    Some nutritional values are unavailable.
                </Text>
            )}

        </View>
    );
}