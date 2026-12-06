import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    ScrollView,
    ActivityIndicator,
} from 'react-native';

// Context and hooks

import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNutrition } from '../hooks/useNutrition';

// Home components

import HomeHeader from './home/HomeHeader';
import HomeGreeting from './home/HomeGreeting';
import HomeCalendar from './home/HomeCalendar';
import HomeMenu from './home/HomeMenu';
import RecommendedRecipes from './home/RecommendedRecipes';

// Guest components

import GuestHome from './home/guest/GuestHome';

// Components

import NutritionSummary from '../components/nutrition/NutritionSummary';
import AddDiaryButton from '../components/diary/AddDiaryButton';
import AddFoodModal from './diary/AddFoodModal';

export default function DiaryScreen({ navigation }) {
    const { colors } = useTheme();
    const { user, loading } = useAuth();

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

    // Reset modal when user changes

    useEffect(() => {
        setAddFoodVisible(false);
    }, [user?.uid]);

    // Handlers

    function handleAddDiary() {
        if (user) {
            setAddFoodVisible(true);
        }
    }

    function handleCloseModal() {
        setAddFoodVisible(false);
    }

    function handleOpenDiary() {
        navigation.navigate('Diary');
    }

    function handleOpenStatistics() {
        navigation.navigate('Statistics');
    }

    // Loading authentication

    if (loading) {
        return (
            <SafeAreaView
                style={{
                    flex: 1,
                    backgroundColor: colors.background,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <ActivityIndicator
                    size="large"
                    color={colors.primary}
                />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: colors.background,
            }}
        >
            <HomeHeader />

            <ScrollView showsVerticalScrollIndicator={false}>

                {user ? (

                    // Registered user

                    <>
                        <HomeGreeting />

                        <HomeCalendar />

                        <NutritionSummary
                            calories={calories}
                            protein={protein}
                            carbs={carbs}
                            fats={fats}
                            onPress={handleOpenDiary}
                        />

                        <AddDiaryButton
                            onPress={handleAddDiary}
                        />

                        <HomeMenu
                            onDiaryPress={handleOpenDiary}
                            onStatisticsPress={handleOpenStatistics}
                        />
                    </>

                ) : (

                    // Guest user

                    <GuestHome
                        navigation={navigation}
                    />

                )}

                {/* Recipes available for everyone */}

                <RecommendedRecipes />

            </ScrollView>

            {/* Add food available for registered users */}

            {user && (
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