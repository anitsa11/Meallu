import { useState, useEffect } from 'react';

import {
    Modal,
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import {
    X,
    CalendarDays,
    Utensils,
    Minus,
    Plus,
    Check,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';

// Constants

import { MEAL_TYPES } from '../../diary/diaryConstants';

// Styles

import { createAddRecipeModalStyles } from './addRecipeModalStyles';

export default function AddRecipeModal({
    visible,
    recipe,
    initialServings = 1,
    initialDate,
    initialMealType = 'lunch',
    isEditing = false,
    onClose,
    onConfirm,
}) {
    const { colors } = useTheme();

    const styles = createAddRecipeModalStyles(colors);

    // Initial date

    const initialDateTime = new Date(initialDate).getTime();

    // State

    const [date, setDate] = useState(
        new Date(initialDateTime)
    );

    const [mealType, setMealType] = useState(initialMealType);

    const [servings, setServings] = useState(initialServings);

    // Reset modal

    useEffect(() => {
        if (visible) {
            setDate(new Date(initialDateTime));
            setServings(initialServings);
            setMealType(initialMealType);
        }
    }, [
        visible,
        initialDateTime,
        initialServings,
        initialMealType,
    ]);

    // Calories

    const caloriesPerServing =
        recipe?.caloriesPerServing ?? recipe?.calories;

    const totalCalories = caloriesPerServing == null
        ? null
        : Math.round(caloriesPerServing * servings);

    // Date

    function changeDate(amount) {
        setDate(previous => {
            const nextDate = new Date(previous);

            nextDate.setDate(
                nextDate.getDate() + amount
            );

            return nextDate;
        });
    }

    function formatDate(date) {
        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    }

    // Servings

    function decreaseServings() {
        setServings(previous =>
            Math.max(1, previous - 1)
        );
    }

    function increaseServings() {
        setServings(previous => previous + 1);
    }

    // Confirm

    function handleConfirm() {
        onConfirm({
            date,
            mealType,
            servings,
        });
    }

    // Button icon

    const ButtonIcon = isEditing ? Check : Plus;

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
                            {isEditing
                                ? 'Edit recipe'
                                : 'Add to diary'}
                        </Text>

                        <TouchableOpacity onPress={onClose}>
                            <X
                                size={22}
                                color={colors.text}
                            />
                        </TouchableOpacity>

                    </View>

                    {/* Date */}

                    <View style={styles.row}>

                        <View style={styles.labelContainer}>
                            <CalendarDays
                                size={20}
                                color={colors.primary}
                            />

                            <Text style={styles.label}>
                                Date
                            </Text>
                        </View>

                        <View style={styles.controls}>

                            <TouchableOpacity
                                style={styles.controlButton}
                                onPress={() => changeDate(-1)}
                            >
                                <ChevronLeft
                                    size={18}
                                    color={colors.primary}
                                />
                            </TouchableOpacity>

                            <Text style={styles.value}>
                                {formatDate(date)}
                            </Text>

                            <TouchableOpacity
                                style={styles.controlButton}
                                onPress={() => changeDate(1)}
                            >
                                <ChevronRight
                                    size={18}
                                    color={colors.primary}
                                />
                            </TouchableOpacity>

                        </View>

                    </View>

                    {/* Meal type */}

                    <View style={styles.mealTypes}>

                        {MEAL_TYPES.map(meal => {
                            const Icon = meal.icon;

                            const selected =
                                mealType === meal.id;

                            return (
                                <TouchableOpacity
                                    key={meal.id}
                                    style={[
                                        styles.mealButton,
                                        selected &&
                                            styles.selectedMeal,
                                    ]}
                                    onPress={() =>
                                        setMealType(meal.id)
                                    }
                                >
                                    <Icon
                                        size={22}
                                        color={
                                            selected
                                                ? colors.primary
                                                : colors.text
                                        }
                                    />

                                    <Text
                                        style={[
                                            styles.mealText,
                                            selected &&
                                                styles.selectedMealText,
                                        ]}
                                    >
                                        {meal.title}
                                    </Text>

                                </TouchableOpacity>
                            );
                        })}

                    </View>

                    {/* Servings */}

                    <View style={styles.row}>

                        <View style={styles.labelContainer}>

                            <Utensils
                                size={20}
                                color={colors.primary}
                            />

                            <Text style={styles.label}>
                                Servings
                            </Text>

                        </View>

                        <View style={styles.controls}>

                            <TouchableOpacity
                                style={[
                                    styles.controlButton,
                                    servings <= 1 &&
                                        styles.disabledButton,
                                ]}
                                disabled={servings <= 1}
                                onPress={decreaseServings}
                            >
                                <Minus
                                    size={18}
                                    color={colors.primary}
                                />
                            </TouchableOpacity>

                            <Text style={styles.value}>
                                {servings}
                            </Text>

                            <TouchableOpacity
                                style={styles.controlButton}
                                onPress={increaseServings}
                            >
                                <Plus
                                    size={18}
                                    color={colors.primary}
                                />
                            </TouchableOpacity>

                        </View>

                    </View>

                    {/* Total calories */}

                    <View style={styles.caloriesRow}>

                        <Text style={styles.label}>
                            Total calories
                        </Text>

                        <Text style={styles.calories}>
                            {totalCalories ?? '—'} kcal
                        </Text>

                    </View>

                    {/* Confirm button */}

                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={handleConfirm}
                    >
                        <ButtonIcon
                            size={20}
                            color={colors.buttonText}
                        />

                        <Text style={styles.addButtonText}>
                            {isEditing
                                ? 'Save changes'
                                : 'Add to diary'}
                        </Text>

                    </TouchableOpacity>

                </View>

            </View>
        </Modal>
    );
}