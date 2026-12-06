import { useState, useEffect } from 'react';

import {
    ScrollView,
    Text,
    View,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
    NotebookPen,
    ChevronRight,
    CalendarDays,
} from 'lucide-react-native';

// Context and hooks

import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useNutrition } from '../../hooks/useNutrition';

// Styles

import { createCalendarStyles } from '../../components/calendar/calendarStyles';

// Components

import MonthCalendar from '../../components/calendar/MonthCalendar';
import NutritionSummary from '../../components/nutrition/NutritionSummary';
import AddDiaryButton from '../../components/diary/AddDiaryButton';
import AddFoodModal from '../diary/AddFoodModal';
import LoginRequired from '../../components/auth/guest/LoginRequired';

export default function CalendarScreen({ navigation }) {
    const { colors } = useTheme();
    const { user, loading } = useAuth();

    const styles = createCalendarStyles(colors);

    // State

    const [addFoodVisible, setAddFoodVisible] = useState(false);

    // Nutrition

    const {
        selectedDate,
        calories,
        protein,
        carbs,
        fats,
    } = useNutrition();

    const formattedDate = selectedDate.toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    });

    // Reset modal when user changes

    useEffect(() => {
        setAddFoodVisible(false);
    }, [user?.uid]);

    // Handlers

    function handleOpenDiary() {
        navigation.navigate('Diary');
    }

    function handleAddDiary() {
        if (user) {
            setAddFoodVisible(true);
        }
    }

    function handleCloseModal() {
        setAddFoodVisible(false);
    }

    // Login

    function handleLogin() {
        navigation.navigate('Profile', {
            screen: 'Login',
        });
    }

    // Register

    function handleRegister() {
        navigation.navigate('Profile', {
            screen: 'Register',
        });
    }

    return (
        <SafeAreaView
            edges={['top', 'left', 'right']}
            style={{
                flex: 1,
                backgroundColor: colors.background,
            }}
        >
            <Text style={styles.screenTitle}>
                Calendar
            </Text>

            {loading ? (

                // Loading authentication

                <View
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <ActivityIndicator
                        size="large"
                        color={colors.primary}
                    />
                </View>

            ) : user ? (

                // Registered user

                <ScrollView showsVerticalScrollIndicator={false}>

                    <MonthCalendar />

                    <Text style={styles.selectedDateTitle}>
                        {formattedDate}
                    </Text>

                    <NutritionSummary
                        calories={calories}
                        protein={protein}
                        carbs={carbs}
                        fats={fats}
                    />

                    <TouchableOpacity
                        style={styles.diaryButton}
                        onPress={handleOpenDiary}
                        activeOpacity={0.8}
                    >
                        <View style={styles.diaryIconContainer}>
                            <NotebookPen
                                size={24}
                                color={colors.primary}
                            />
                        </View>

                        <View style={styles.diaryTextContainer}>
                            <Text style={styles.diaryButtonTitle}>
                                Food diary
                            </Text>

                            <Text style={styles.diaryButtonSubtitle}>
                                View meals for selected date
                            </Text>
                        </View>

                        <ChevronRight
                            size={22}
                            color={colors.primary}
                        />

                    </TouchableOpacity>

                    <AddDiaryButton
                        onPress={handleAddDiary}
                    />

                </ScrollView>

            ) : (

                // Guest user

                <LoginRequired
                    title="Plan your meals"
                    description="Log in or create an account to track your daily meals and organize your nutrition calendar."
                    icon={CalendarDays}
                    onLogin={handleLogin}
                    onRegister={handleRegister}
                />

            )}

            {/* Add food modal */}

            {user && !loading && (
                <AddFoodModal
                    visible={addFoodVisible}
                    initialDate={selectedDate}
                    navigation={navigation}
                    onClose={handleCloseModal}
                />
            )}

        </SafeAreaView>
    );
}