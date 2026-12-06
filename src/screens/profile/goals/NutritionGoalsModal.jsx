import { useState, useEffect } from 'react';

import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';

import {
    Target,
    X,
    Check,
} from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';
import { useDiary } from '../../diary/DiaryContext';
import { useAuth } from '../../../context/AuthContext';

// Styles

import { createNutritionGoalsStyles } from './nutritionGoalsStyles';

export default function NutritionGoalsModal({
    visible,
    onClose,
}) {
    const { colors } = useTheme();

    const { user } = useAuth();

    const {
        dailyGoal,
        setDailyGoal,
    } = useDiary();

    const styles = createNutritionGoalsStyles(colors);

    // State

    const [goal, setGoal] = useState(String(dailyGoal));
    const [error, setError] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Reset modal

    useEffect(() => {
        if (visible) {
            setGoal(String(dailyGoal));
            setError('');
        }
    }, [visible, dailyGoal]);

    // Change goal

    function handleChangeGoal(value) {
        setGoal(value);
        setError('');
    }

    // Close modal

    function handleClose() {
        if (!isSaving) {
            onClose();
        }
    }

    // Save daily goal

    async function handleSave() {
        if (isSaving) {
            return;
        }

        if (!user) {
            Alert.alert(
                'Login required',
                'Please log in to update your nutrition goals.'
            );

            return;
        }

        const newGoal = Number(goal.trim());

        // Validation

        if (
            !goal.trim() ||
            !Number.isSafeInteger(newGoal) ||
            newGoal <= 0
        ) {
            setError('Please enter a valid daily calorie goal.');

            return;
        }

        if (newGoal === dailyGoal) {
            onClose();

            return;
        }

        setIsSaving(true);

        try {
            await setDailyGoal(newGoal);

            onClose();

            Alert.alert(
                'Goal updated',
                'Your daily calorie goal has been saved.'
            );

        } catch (error) {
            console.error('Daily goal saving error:', error);

            Alert.alert(
                'Unable to save goal',
                'Something went wrong. Please try again.'
            );

        } finally {
            setIsSaving(false);
        }
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={handleClose}
        >
            <KeyboardAvoidingView
                style={styles.overlay}
                behavior={
                    Platform.OS === 'ios'
                        ? 'padding'
                        : 'height'
                }
            >

                <View style={styles.container}>

                    {/* Header */}

                    <View style={styles.header}>

                        <Text style={styles.title}>
                            Nutrition goals
                        </Text>

                        <TouchableOpacity
                            onPress={handleClose}
                            disabled={isSaving}
                        >
                            <X
                                size={22}
                                color={colors.text}
                            />
                        </TouchableOpacity>

                    </View>

                    {/* Current goal */}

                    <View style={styles.goalContainer}>

                        <View style={styles.iconContainer}>
                            <Target
                                size={32}
                                color={colors.primary}
                            />
                        </View>

                        <Text style={styles.description}>
                            Current daily goal
                        </Text>

                        <Text style={styles.currentGoal}>
                            {dailyGoal.toLocaleString('en-GB')} kcal
                        </Text>

                    </View>

                    {/* Goal input */}

                    <Text style={styles.label}>
                        Daily calorie goal
                    </Text>

                    <View style={[
                        styles.inputContainer,
                        error && { borderColor: colors.error },
                    ]}>

                        <TextInput
                            style={styles.input}
                            value={goal}
                            onChangeText={handleChangeGoal}
                            keyboardType="number-pad"
                            placeholder="2000"
                            placeholderTextColor={colors.textSecondary}
                            editable={!isSaving}
                        />

                        <Text style={styles.unit}>
                            kcal
                        </Text>

                    </View>

                    {error ? (
                        <Text style={styles.error}>
                            {error}
                        </Text>
                    ) : null}

                    {/* Save button */}

                    <TouchableOpacity
                        style={[
                            styles.saveButton,
                            isSaving && styles.disabledButton,
                        ]}
                        onPress={handleSave}
                        disabled={isSaving}
                        activeOpacity={0.8}
                    >

                        {isSaving ? (
                            <ActivityIndicator
                                size="small"
                                color={colors.buttonText}
                            />
                        ) : (
                            <Check
                                size={20}
                                color={colors.buttonText}
                            />
                        )}

                        <Text style={styles.saveButtonText}>
                            {isSaving
                                ? 'Saving...'
                                : 'Save changes'}
                        </Text>

                    </TouchableOpacity>

                </View>

            </KeyboardAvoidingView>
        </Modal>
    );
}