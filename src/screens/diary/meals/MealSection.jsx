import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import {
    Plus,
    ChevronDown,
    ChevronUp,
} from 'lucide-react-native';

import MealProgress from './MealProgress';
import MealItem from './MealItem';

import {
    calculateTotalNutrition,
    calculateMealGoal,
} from '../diaryCalculations';

export default function MealSection({
    meal,
    entries,
    dailyGoal,
    colors,
    styles,
    onAdd,
    onEdit,
    onDelete,
}) {
    const [isExpanded, setIsExpanded] = useState(false);

    const nutrition = calculateTotalNutrition(entries);

    const mealGoal = calculateMealGoal(
        dailyGoal,
        meal.percentage
    );

    const Icon = meal.icon;

    const mealColors = {
        breakfast: colors.warning,
        lunch: colors.success,
        dinner: colors.primary,
        snacks: colors.primaryDark,
    };

    return (
        <View style={styles.mealCard}>

            <View style={styles.mealHeader}>

                <View style={[
                    styles.mealIconContainer,
                    {
                        backgroundColor: colors.accent,
                    },
                ]}>
                    <Icon
                        size={24}
                        color={mealColors[meal.id]}
                    />
                </View>

                <View style={styles.mealDetails}>
                    <Text style={styles.mealTitle}>
                        {meal.title}
                    </Text>

                    <Text style={styles.secondaryText}>
                        {Math.round(nutrition.calories)}
                        {' / '}
                        {Math.round(mealGoal)} kcal
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.mealAddButton}
                    onPress={() => onAdd(meal.id)}
                >
                    <Plus
                        size={22}
                        color={colors.buttonText}
                    />
                </TouchableOpacity>

            </View>

            <MealProgress
                consumed={nutrition.calories}
                goal={mealGoal}
                colors={colors}
                styles={styles}
            />

            <TouchableOpacity
                style={styles.mealExpandButton}
                onPress={() => setIsExpanded(prev => !prev)}
            >
                <Text style={styles.secondaryText}>
                    {entries.length}
                    {entries.length === 1
                        ? ' food item'
                        : ' food items'}
                </Text>

                {isExpanded ? (
                    <ChevronUp
                        size={20}
                        color={colors.textSecondary}
                    />
                ) : (
                    <ChevronDown
                        size={20}
                        color={colors.textSecondary}
                    />
                )}
            </TouchableOpacity>

            {isExpanded && (
                <View style={styles.mealFoodList}>
                    {entries.length === 0 ? (
                        <Text style={styles.emptyMealText}>
                            No food added yet
                        </Text>
                    ) : (
                        entries.map(food => (
                            <MealItem
                                key={food.id}
                                food={food}
                                colors={colors}
                                styles={styles}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />
                        ))
                    )}
                </View>
            )}

        </View>
    );
}