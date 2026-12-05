import { View, Text, Image } from 'react-native';

import {
    Utensils,
    Flame,
    Clock,
    Users,
} from 'lucide-react-native';

export default function RecipeInformation({
    recipe,
    category,
    servings,
    multiplier,
    colors,
    styles,
}) {
    const information = [
        {
            id: 'calories',
            icon: Flame,
            value: `${Math.round(recipe.calories * multiplier)} kcal`,
            label: 'Calories',
        },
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

            <Text style={styles.category}>
                {category}
            </Text>

            <Text style={styles.recipeTitle}>
                {recipe.title}
            </Text>

            <Text style={styles.description}>
                {recipe.description}
            </Text>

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