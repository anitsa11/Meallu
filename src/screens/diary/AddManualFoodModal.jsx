import { useState, useEffect } from 'react';

import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
    ActivityIndicator,
} from 'react-native';

import {
    X,
    CalendarDays,
    Plus,
    Check,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react-native';

// Context

import { useTheme } from '../../theme/ThemeContext';
import { useDiary } from './DiaryContext';
import { useCalendarContext } from '../../context/CalendarContext';
import { useAuth } from '../../context/AuthContext';

// Constants

import { MEAL_TYPES } from './diaryConstants';

// Styles

import { createAddManualFoodModalStyles } from './addManualFoodModalStyles';

export default function AddManualFoodModal({
    visible,
    date,
    mealType,
    editingFood = null,
    onClose,
}) {
    const { colors } = useTheme();

    const { addFood, updateFood } = useDiary();

    const { user } = useAuth();

    const { setSelectedDate } = useCalendarContext();

    const styles = createAddManualFoodModalStyles(colors);

    // Editing mode

    const isEditing = editingFood !== null;

    // Initial date

    const initialDateTime = editingFood
        ? new Date(`${editingFood.date}T12:00:00`).getTime()
        : date
            ? new Date(date).getTime()
            : 0;

    // State

    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('100');
    const [calories, setCalories] = useState('');
    const [protein, setProtein] = useState('');
    const [carbs, setCarbs] = useState('');
    const [fats, setFats] = useState('');

    const [isSaving, setIsSaving] = useState(false);

    const [selectedDate, setFoodDate] = useState(
        () => new Date()
    );

    const [selectedMealType, setMealType] = useState(
        mealType || 'lunch'
    );

    // Reset form

    useEffect(() => {
        if (visible) {
            setName(editingFood?.name ?? '');

            setQuantity(
                String(editingFood?.quantity ?? 100)
            );

            setCalories(
                String(editingFood?.caloriesPer100g ?? '')
            );

            setProtein(
                String(editingFood?.proteinPer100g ?? '')
            );

            setCarbs(
                String(editingFood?.carbsPer100g ?? '')
            );

            setFats(
                String(editingFood?.fatsPer100g ?? '')
            );

            setFoodDate(
                initialDateTime
                    ? new Date(initialDateTime)
                    : new Date()
            );

            setMealType(
                editingFood?.mealType || mealType || 'lunch'
            );
        }
    }, [
        visible,
        editingFood,
        initialDateTime,
        mealType,
    ]);

    // Meal type

    const selectedMeal = MEAL_TYPES.find(
        meal => meal.id === selectedMealType
    );

    const MealIcon = selectedMeal?.icon;

    // Change meal type

    function changeMealType() {
        const currentIndex = MEAL_TYPES.findIndex(
            meal => meal.id === selectedMealType
        );

        const nextIndex =
            (currentIndex + 1) % MEAL_TYPES.length;

        setMealType(MEAL_TYPES[nextIndex].id);
    }

    // Date

    const formattedDate = selectedDate.toLocaleDateString(
        'en-GB',
        {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        }
    );

    function changeDate(amount) {
        setFoodDate(previousDate => {
            const nextDate = new Date(previousDate);

            nextDate.setDate(
                nextDate.getDate() + amount
            );

            return nextDate;
        });
    }

    function formatDateKey(date) {
        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, '0');

        const day = String(
            date.getDate()
        ).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }

    // Numeric values

    function parseNumber(value) {
        if (value.trim() === '') {
            return null;
        }

        return Number(
            value.trim().replace(',', '.')
        );
    }

    const quantityValue = parseNumber(quantity);
    const caloriesValue = parseNumber(calories);
    const proteinValue = parseNumber(protein);
    const carbsValue = parseNumber(carbs);
    const fatsValue = parseNumber(fats);

    // Calories

    const totalCalories =
        Number.isFinite(quantityValue) &&
        Number.isFinite(caloriesValue) &&
        quantityValue > 0 &&
        caloriesValue >= 0
            ? Math.round(
                (caloriesValue * quantityValue) / 100
            )
            : null;

    // Validation

    function isValidOptionalValue(value) {
        return value === null ||
            (Number.isFinite(value) && value >= 0);
    }

    function validateForm() {
        if (!name.trim()) {
            Alert.alert(
                'Missing food name',
                'Please enter a food name.'
            );

            return false;
        }

        if (
            !Number.isFinite(quantityValue) ||
            quantityValue <= 0
        ) {
            Alert.alert(
                'Invalid quantity',
                'Please enter a valid quantity in grams.'
            );

            return false;
        }

        if (
            !Number.isFinite(caloriesValue) ||
            caloriesValue < 0
        ) {
            Alert.alert(
                'Invalid calories',
                'Please enter calories per 100 g.'
            );

            return false;
        }

        if (
            !isValidOptionalValue(proteinValue) ||
            !isValidOptionalValue(carbsValue) ||
            !isValidOptionalValue(fatsValue)
        ) {
            Alert.alert(
                'Invalid nutritional values',
                'Please enter valid non-negative values.'
            );

            return false;
        }

        if (
            !selectedMeal ||
            !Number.isFinite(selectedDate.getTime())
        ) {
            Alert.alert(
                'Invalid meal',
                'Please select a valid date and meal type.'
            );

            return false;
        }

        return true;
    }

    // Close modal

    function handleClose() {
        if (!isSaving) {
            onClose();
        }
    }

    // Add or update food

    async function handleSaveFood() {
        if (isSaving) {
            return;
        }

        if (!user) {
            Alert.alert(
                'Login required',
                'Please log in to manage your food diary.'
            );

            return;
        }

        if (!validateForm()) {
            return;
        }

        const foodData = {
            type: 'food',

            date: formatDateKey(selectedDate),

            mealType: selectedMealType,

            name: name.trim(),

            quantity: quantityValue,

            caloriesPer100g: caloriesValue,

            proteinPer100g: proteinValue,

            carbsPer100g: carbsValue,

            fatsPer100g: fatsValue,
        };

        setIsSaving(true);

        try {
            if (isEditing) {
                await updateFood(editingFood.id, foodData);
            } else {
                await addFood(foodData);
            }

            setSelectedDate(selectedDate);

            onClose();

            Alert.alert(
                isEditing ? 'Food updated' : 'Food added',

                isEditing
                    ? 'Your changes have been saved.'
                    : `${name.trim()} has been added to your diary.`
            );
        } catch (error) {
            console.error('Food saving error:', error);

            Alert.alert(
                'Unable to save food',
                'Something went wrong. Please try again.'
            );
        } finally {
            setIsSaving(false);
        }
    }

    // Button icon

    const ButtonIcon = isEditing ? Check : Plus;

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={handleClose}
        >
            <KeyboardAvoidingView
                style={styles.overlay}
                behavior={
                    Platform.OS === 'ios'
                        ? 'padding'
                        : undefined
                }
            >

                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={handleClose}
                    disabled={isSaving}
                />

                <View style={styles.container}>

                    <View style={styles.handle} />

                    {/* Header */}

                    <View style={styles.header}>

                        <Text style={styles.title}>
                            {isEditing
                                ? 'Edit food'
                                : 'Add food manually'}
                        </Text>

                        <TouchableOpacity
                            onPress={handleClose}
                            disabled={isSaving}
                        >
                            <X
                                size={24}
                                color={colors.textSecondary}
                            />
                        </TouchableOpacity>

                    </View>

                    <ScrollView
                        contentContainerStyle={styles.content}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >

                        {/* Date and meal */}

                        <View style={styles.mealInfo}>

                            <View style={styles.infoItem}>

                                {isEditing ? (
                                    <TouchableOpacity
                                        onPress={() => changeDate(-1)}
                                        disabled={isSaving}
                                        accessibilityLabel="Previous day"
                                        accessibilityRole="button"
                                    >
                                        <ChevronLeft
                                            size={20}
                                            color={colors.primary}
                                        />
                                    </TouchableOpacity>
                                ) : (
                                    <CalendarDays
                                        size={20}
                                        color={colors.primary}
                                    />
                                )}

                                <Text style={styles.infoText}>
                                    {formattedDate}
                                </Text>

                                {isEditing && (
                                    <TouchableOpacity
                                        onPress={() => changeDate(1)}
                                        disabled={isSaving}
                                        accessibilityLabel="Next day"
                                        accessibilityRole="button"
                                    >
                                        <ChevronRight
                                            size={20}
                                            color={colors.primary}
                                        />
                                    </TouchableOpacity>
                                )}

                            </View>

                            <TouchableOpacity
                                style={styles.infoItem}
                                disabled={!isEditing || isSaving}
                                onPress={changeMealType}
                                accessibilityRole="button"
                                accessibilityLabel="Change meal type"
                            >

                                {MealIcon && (
                                    <MealIcon
                                        size={20}
                                        color={colors.primary}
                                    />
                                )}

                                <Text style={styles.infoText}>
                                    {selectedMeal?.title}
                                </Text>

                                {isEditing && (
                                    <ChevronRight
                                        size={16}
                                        color={colors.primary}
                                    />
                                )}

                            </TouchableOpacity>

                        </View>

                        {/* Food name */}

                        <View style={styles.field}>

                            <Text style={styles.label}>
                                Food name
                            </Text>

                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                                editable={!isSaving}
                                placeholder="e.g. Avocado"
                                placeholderTextColor={
                                    colors.textSecondary
                                }
                                maxLength={100}
                            />

                        </View>

                        {/* Quantity and calories */}

                        <View style={styles.row}>

                            <View style={styles.field}>

                                <Text style={styles.label}>
                                    Quantity (g)
                                </Text>

                                <TextInput
                                    style={styles.input}
                                    value={quantity}
                                    onChangeText={setQuantity}
                                    editable={!isSaving}
                                    keyboardType="decimal-pad"
                                    placeholder="100"
                                    placeholderTextColor={
                                        colors.textSecondary
                                    }
                                />

                            </View>

                            <View style={styles.field}>

                                <Text style={styles.label}>
                                    Calories / 100 g
                                </Text>

                                <TextInput
                                    style={styles.input}
                                    value={calories}
                                    onChangeText={setCalories}
                                    editable={!isSaving}
                                    keyboardType="decimal-pad"
                                    placeholder="kcal"
                                    placeholderTextColor={
                                        colors.textSecondary
                                    }
                                />

                            </View>

                        </View>

                        {/* Macronutrients */}

                        <View style={styles.sectionHeader}>

                            <Text style={styles.sectionTitle}>
                                Nutrition per 100 g
                            </Text>

                            <Text style={styles.sectionSubtitle}>
                                Optional nutritional values
                            </Text>

                        </View>

                        <View style={styles.row}>

                            <View style={styles.field}>

                                <Text style={styles.label}>
                                    Protein (g)
                                </Text>

                                <TextInput
                                    style={styles.input}
                                    value={protein}
                                    onChangeText={setProtein}
                                    editable={!isSaving}
                                    keyboardType="decimal-pad"
                                    placeholder="—"
                                    placeholderTextColor={
                                        colors.textSecondary
                                    }
                                />

                            </View>

                            <View style={styles.field}>

                                <Text style={styles.label}>
                                    Carbs (g)
                                </Text>

                                <TextInput
                                    style={styles.input}
                                    value={carbs}
                                    onChangeText={setCarbs}
                                    editable={!isSaving}
                                    keyboardType="decimal-pad"
                                    placeholder="—"
                                    placeholderTextColor={
                                        colors.textSecondary
                                    }
                                />

                            </View>

                            <View style={styles.field}>

                                <Text style={styles.label}>
                                    Fats (g)
                                </Text>

                                <TextInput
                                    style={styles.input}
                                    value={fats}
                                    onChangeText={setFats}
                                    editable={!isSaving}
                                    keyboardType="decimal-pad"
                                    placeholder="—"
                                    placeholderTextColor={
                                        colors.textSecondary
                                    }
                                />

                            </View>

                        </View>

                        {/* Total calories */}

                        <View style={styles.caloriesRow}>

                            <Text style={styles.label}>
                                Total calories
                            </Text>

                            <Text style={styles.caloriesValue}>
                                {totalCalories ?? '—'} kcal
                            </Text>

                        </View>

                        {/* Save button */}

                        <TouchableOpacity
                            style={[
                                styles.addButton,
                                isSaving && { opacity: 0.6 },
                            ]}
                            onPress={handleSaveFood}
                            disabled={isSaving}
                            activeOpacity={0.8}
                        >

                            {isSaving ? (
                                <ActivityIndicator
                                    size="small"
                                    color={colors.buttonText}
                                />
                            ) : (
                                <ButtonIcon
                                    size={20}
                                    color={colors.buttonText}
                                />
                            )}

                            <Text style={styles.addButtonText}>
                                {isSaving
                                    ? 'Saving...'
                                    : isEditing
                                        ? 'Save changes'
                                        : 'Add to diary'}
                            </Text>

                        </TouchableOpacity>

                    </ScrollView>

                </View>

            </KeyboardAvoidingView>
        </Modal>
    );
}