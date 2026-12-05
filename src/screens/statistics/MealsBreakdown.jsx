import { View, Text } from 'react-native';

export default function MealsBreakdown({
    mealsBreakdown,
    colors,
    styles,
}) {
    return (
        <View style={styles.sectionCard}>

            {/* Header */}

            <View>
                <Text style={styles.sectionTitle}>
                    Meals breakdown
                </Text>

                <Text style={styles.sectionSubtitle}>
                    Calorie distribution by meal
                </Text>
            </View>

            {/* Meals */}

            <View style={styles.mealsList}>

                {mealsBreakdown.map(meal => {

                    const Icon = meal.icon;

                    return (
                        <View
                            key={meal.id}
                            style={styles.mealRow}
                        >

                            {/* Meal icon */}

                            <View style={styles.mealIcon}>
                                <Icon
                                    size={21}
                                    color={colors.primary}
                                />
                            </View>

                            {/* Meal information */}

                            <View style={styles.mealContent}>

                                <View style={styles.mealHeader}>

                                    <Text style={styles.mealName}>
                                        {meal.title}
                                    </Text>

                                    <Text style={styles.mealCalories}>
                                        {meal.calories.toLocaleString('en-GB')} kcal
                                    </Text>

                                </View>

                                {/* Progress bar */}

                                <View style={styles.mealProgressTrack}>

                                    <View
                                        style={[
                                            styles.mealProgressFill,
                                            {
                                                width: `${meal.percentage}%`,
                                            },
                                        ]}
                                    />

                                </View>

                            </View>

                            {/* Percentage */}

                            <Text style={styles.mealPercentage}>
                                {meal.percentage}%
                            </Text>

                        </View>
                    );
                })}

            </View>

        </View>
    );
}