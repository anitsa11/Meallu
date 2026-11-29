import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';

import { useTheme } from '../theme/ThemeContext';
import { useNutrition } from '../hooks/useNutrition';

import HomeHeader from './home/HomeHeader';
import HomeGreeting from './home/HomeGreeting';
import HomeCalendar from './home/HomeCalendar';
import HomeMenu from './home/HomeMenu';

import NutritionSummary from '../components/nutrition/NutritionSummary';
import AddDiaryButton from '../components/diary/AddDiaryButton';
import RecommendedRecipes from './home/RecommendedRecipes';

export default function DiaryScreen() {
    const { colors } = useTheme();

    const {
        dateKey,
        calories,
        protein,
        carbs,
        fats,
    } = useNutrition();

    function handleAddDiary() {
        console.log('Add to diary:', dateKey);
    }

    function handleOpenDiary() {
        console.log('Open food diary:', dateKey);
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

        </SafeAreaView>
    );
}