import { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';

import {
    Utensils,
    EllipsisVertical,
    Pencil,
    Trash2,
} from 'lucide-react-native';

// Calculations

import { calculateFoodNutrition } from '../diaryCalculations';

export default function MealItem({
    food,
    colors,
    styles,
    onEdit,
    onDelete,
}) {
    const [menuVisible, setMenuVisible] = useState(false);

    // Nutrition

    const nutrition = calculateFoodNutrition(food);

    // Quantity

    const isRecipe = food.type === 'recipe';

    const quantityText = isRecipe
        ? `${food.servings} ${food.servings === 1 ? 'serving' : 'servings'}`
        : `${food.quantity} g`;

    const caloriesText = nutrition.calories == null
        ? '— kcal'
        : `${Math.round(nutrition.calories)} kcal`;

    // Delete food

    function handleDelete() {
        setMenuVisible(false);

        Alert.alert(
            'Delete food',
            `Remove ${food.name} from your diary?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => onDelete(food.id),
                },
            ]
        );
    }

    return (
        <View style={styles.mealItemContainer}>

            <View style={styles.mealItemRow}>

                <View style={styles.foodIconContainer}>
                    <Utensils
                        size={18}
                        color={colors.primary}
                    />
                </View>

                <View style={styles.foodDetails}>

                    <Text style={styles.foodName}>
                        {food.name}
                    </Text>

                    <Text style={styles.secondaryText}>
                        {quantityText}
                    </Text>

                </View>

                <Text style={styles.foodCalories}>
                    {caloriesText}
                </Text>

                <TouchableOpacity
                    style={styles.foodMenuButton}
                    onPress={() => setMenuVisible(prev => !prev)}
                >
                    <EllipsisVertical
                        size={20}
                        color={colors.textSecondary}
                    />
                </TouchableOpacity>

            </View>

            {menuVisible && (
                <View style={styles.foodActions}>

                    <TouchableOpacity
                        style={styles.foodActionButton}
                        onPress={() => {
                            setMenuVisible(false);
                            onEdit(food);
                        }}
                    >
                        <Pencil
                            size={16}
                            color={colors.primary}
                        />

                        <Text style={styles.foodActionText}>
                            Edit
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.foodActionButton}
                        onPress={handleDelete}
                    >
                        <Trash2
                            size={16}
                            color={colors.error}
                        />

                        <Text style={[
                            styles.foodActionText,
                            { color: colors.error },
                        ]}>
                            Delete
                        </Text>
                    </TouchableOpacity>

                </View>
            )}

        </View>
    );
}