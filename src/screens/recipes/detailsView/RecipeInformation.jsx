import {
    View,
    Text,
    Image,
    TouchableOpacity,
} from 'react-native';

import {
    Utensils,
    Flame,
    Clock,
    Users,
    Plus,
} from 'lucide-react-native';

export default function RecipeInformation({
    recipe,
    category,
    servings,
    multiplier,
    colors,
    styles,
    onAddToDiary,
}) {
    // Calories

    const totalCalories = Math.round(
        recipe.calories * multiplier
    );

    // Recipe information

    const information = [
        {
            id: 'time',
            icon: Clock,
            value: `${recipe.time} min`,
            label: 'Total time',
        },
        {
            id: 'servings',
            icon: Users,
            value: servings,
            label: 'Servings',
        },
    ];

    return (
        <View style={styles.information}>

            {/* Recipe image */}

            {recipe.image ? (
                <Image
                    source={{ uri: recipe.image }}
                    style={styles.recipeImage}
                    resizeMode="cover"
                />
            ) : (
                <View
                    style={[
                        styles.recipeImage,
                        styles.imagePlaceholder,
                    ]}
                >
                    <Utensils
                        size={48}
                        color={colors.primary}
                    />
                </View>
            )}

            {/* Recipe details */}

            <Text style={styles.category}>
                {category}
            </Text>

            <Text style={styles.recipeTitle}>
                {recipe.title}
            </Text>

            <Text style={styles.description}>
                {recipe.description}
            </Text>

            {/* Calories and quick add button */}

            <View style={styles.quickAddRow}>

                <View style={styles.quickCalories}>

                    <Flame
                        size={26}
                        color={colors.primary}
                    />

                    <View>

                        <Text style={styles.quickCaloriesValue}>
                            {totalCalories} kcal
                        </Text>

                        <Text style={styles.quickCaloriesLabel}>
                            {servings === 1
                                ? 'Per serving'
                                : `${servings} servings`}
                        </Text>

                    </View>

                </View>

                <TouchableOpacity
                    style={styles.quickAddButton}
                    onPress={onAddToDiary}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityLabel="Add to diary"
                >
                    <Plus
                        size={18}
                        color={colors.buttonText}
                    />

                    <Text style={styles.quickAddButtonText}>
                        Add to diary
                    </Text>

                </TouchableOpacity>

            </View>

            {/* Time and servings */}

            <View style={styles.informationRow}>

                {information.map((item) => {
                    const Icon = item.icon;

                    return (
                        <View
                            key={item.id}
                            style={styles.informationCard}
                        >
                            <Icon
                                size={23}
                                color={colors.primary}
                            />

                            <Text style={styles.informationValue}>
                                {item.value}
                            </Text>

                            <Text style={styles.informationLabel}>
                                {item.label}
                            </Text>

                        </View>
                    );
                })}

            </View>

        </View>
    );
}