import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';

// Context and hooks

import { useTheme } from '../theme/ThemeContext';
import { useNutrition } from '../hooks/useNutrition';

// Home components

import HomeHeader from './home/HomeHeader';
import HomeGreeting from './home/HomeGreeting';
import HomeCalendar from './home/HomeCalendar';
import HomeMenu from './home/HomeMenu';
import RecommendedRecipes from './home/RecommendedRecipes';

// Components

import NutritionSummary from '../components/nutrition/NutritionSummary';
import AddDiaryButton from '../components/diary/AddDiaryButton';
import AddFoodModal from './diary/AddFoodModal';

export default function DiaryScreen({ navigation }) {
    const { colors } = useTheme();

    // State

    const [addFoodVisible, setAddFoodVisible] = useState(false);

    // Nutrition

    const {
        selectedDate,
        dateKey,
        calories,
        protein,
        carbs,
        fats,
    } = useNutrition();

    // Handlers

    function handleAddDiary() {
        setAddFoodVisible(true);
    }

    function handleCloseModal() {
        setAddFoodVisible(false);
    }

    function handleOpenDiary() {
        navigation.navigate('Diary');
    }

    function handleOpenStatistics() {
        console.log('Open statistics:', dateKey);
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

                <RecommendedRecipes />

            </ScrollView>

            <AddFoodModal
                visible={addFoodVisible}
                initialDate={selectedDate}
                navigation={navigation}
                onClose={handleCloseModal}
            />

        </SafeAreaView>
    );
}