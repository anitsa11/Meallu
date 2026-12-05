import { useState, useEffect } from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';

import {
    X,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    BookOpen,
    Heart,
    PencilLine,
} from 'lucide-react-native';

// Context

import { useTheme } from '../../theme/ThemeContext';

// Constants

import { MEAL_TYPES } from './diaryConstants';

// Styles

import { createAddFoodModalStyles } from './addFoodModalStyles';

// Components

import AddManualFoodModal from './AddManualFoodModal';

export default function AddFoodModal({
    visible,
    initialDate,
    initialMealType = 'lunch',
    navigation,
    onClose,
}) {
    const { colors } = useTheme();
    const styles = createAddFoodModalStyles(colors);

    // Initial date

    const initialDateTime = new Date(initialDate).getTime();

    // State

    const [date, setDate] = useState(
        new Date(initialDateTime)
    );

    const [mealType, setMealType] = useState(initialMealType);

    const [manualFoodVisible, setManualFoodVisible] = useState(false);

    // Reset modal

    useEffect(() => {
        if (visible) {
            setDate(new Date(initialDateTime));
            setMealType(initialMealType);
            setManualFoodVisible(false);
        }
    }, [visible, initialDateTime, initialMealType]);

    // Date

    const formattedDate = date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });

    function changeDate(amount) {
        setDate(previousDate => {
            const nextDate = new Date(previousDate);

            nextDate.setDate(
                nextDate.getDate() + amount
            );

            return nextDate;
        });
    }

    // Navigation params

    function getMealParams() {
        return {
            addToDiary: true,
            selectedDate: date.toISOString(),
            mealType,
        };
    }

    // Choose recipe

    function handleChooseRecipe() {
        onClose();

        navigation.navigate('Recipes', {
            screen: 'RecipesMain',
            params: getMealParams(),
        });
    }

    // Favorite recipes

    function handleFavoriteRecipes() {
        onClose();

        navigation.navigate('Recipes', {
            screen: 'FavoriteRecipes',
            params: getMealParams(),
            initial: false,
        });
    }

    // Manual food

    function handleManualAdd() {
        setManualFoodVisible(true);
    }

    function handleCloseManualFood() {
        setManualFoodVisible(false);
        onClose();
    }

    // Manual food modal

    if (visible && manualFoodVisible) {
        return (
            <AddManualFoodModal
                visible={true}
                date={date}
                mealType={mealType}
                onClose={handleCloseManualFood}
            />
        );
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>

                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={onClose}
                />

                <View style={styles.container}>

                    <View style={styles.handle} />

                    {/* Header */}

                    <View style={styles.header}>

                        <Text style={styles.title}>
                            Add food
                        </Text>

                        <TouchableOpacity onPress={onClose}>
                            <X
                                size={24}
                                color={colors.textSecondary}
                            />
                        </TouchableOpacity>

                    </View>

                    {/* Date */}

                    <View style={styles.dateRow}>

                        <CalendarDays
                            size={21}
                            color={colors.primary}
                        />

                        <TouchableOpacity
                            style={styles.dateButton}
                            onPress={() => changeDate(-1)}
                        >
                            <ChevronLeft
                                size={20}
                                color={colors.primary}
                            />
                        </TouchableOpacity>

                        <Text style={styles.dateText}>
                            {formattedDate}
                        </Text>

                        <TouchableOpacity
                            style={styles.dateButton}
                            onPress={() => changeDate(1)}
                        >
                            <ChevronRight
                                size={20}
                                color={colors.primary}
                            />
                        </TouchableOpacity>

                    </View>

                    {/* Meal type */}

                    <Text style={styles.sectionTitle}>
                        Meal type
                    </Text>

                    <View style={styles.mealTypes}>

                        {MEAL_TYPES.map(meal => {
                            const Icon = meal.icon;

                            const isSelected =
                                mealType === meal.id;

                            return (
                                <TouchableOpacity
                                    key={meal.id}
                                    style={[
                                        styles.mealButton,
                                        isSelected &&
                                            styles.selectedMeal,
                                    ]}
                                    onPress={() =>
                                        setMealType(meal.id)
                                    }
                                >
                                    <Icon
                                        size={22}
                                        color={
                                            isSelected
                                                ? colors.primary
                                                : colors.textSecondary
                                        }
                                    />

                                    <Text style={[
                                        styles.mealText,
                                        isSelected &&
                                            styles.selectedMealText,
                                    ]}>
                                        {meal.title}
                                    </Text>

                                </TouchableOpacity>
                            );
                        })}

                    </View>

                    {/* Add options */}

                    <Text style={styles.sectionTitle}>
                        Choose how to add food
                    </Text>

                    {/* Choose recipe */}

                    <TouchableOpacity
                        style={[
                            styles.optionCard,
                            styles.primaryOption,
                        ]}
                        onPress={handleChooseRecipe}
                        activeOpacity={0.8}
                    >
                        <View style={styles.optionIcon}>
                            <BookOpen
                                size={24}
                                color={colors.primary}
                            />
                        </View>

                        <View style={styles.optionContent}>
                            <Text style={styles.optionTitle}>
                                Choose a recipe
                            </Text>

                            <Text style={styles.optionSubtitle}>
                                Browse recipe catalog
                            </Text>
                        </View>

                        <ChevronRight
                            size={20}
                            color={colors.primary}
                        />

                    </TouchableOpacity>

                    {/* Favorite recipes */}

                    <TouchableOpacity
                        style={styles.optionCard}
                        onPress={handleFavoriteRecipes}
                        activeOpacity={0.8}
                    >
                        <View style={styles.optionIcon}>
                            <Heart
                                size={24}
                                color={colors.primary}
                            />
                        </View>

                        <View style={styles.optionContent}>
                            <Text style={styles.optionTitle}>
                                Favorite recipes
                            </Text>

                            <Text style={styles.optionSubtitle}>
                                Choose a saved recipe
                            </Text>
                        </View>

                        <ChevronRight
                            size={20}
                            color={colors.primary}
                        />

                    </TouchableOpacity>

                    {/* Manual food */}

                    <TouchableOpacity
                        style={styles.optionCard}
                        onPress={handleManualAdd}
                        activeOpacity={0.8}
                    >
                        <View style={styles.optionIcon}>
                            <PencilLine
                                size={24}
                                color={colors.primary}
                            />
                        </View>

                        <View style={styles.optionContent}>
                            <Text style={styles.optionTitle}>
                                Add manually
                            </Text>

                            <Text style={styles.optionSubtitle}>
                                Enter food and nutritional values
                            </Text>
                        </View>

                        <ChevronRight
                            size={20}
                            color={colors.primary}
                        />

                    </TouchableOpacity>

                </View>

            </View>
        </Modal>
    );
}