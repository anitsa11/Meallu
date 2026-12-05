import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Context

import { useTheme } from '../../theme/ThemeContext';

// Hooks

import { useStatistics } from '../../hooks/useStatistics';

// Styles

import { createStatisticsStyles } from './statisticsStyles';

// Components

import StatisticsHeader from './StatisticsHeader';
import StatisticsPeriod from './StatisticsPeriod';
import StatisticsSummary from './StatisticsSummary';
import CaloriesChart from './CaloriesChart';
import MealsBreakdown from './MealsBreakdown';

export default function StatisticsScreen({ navigation }) {

    const { colors } = useTheme();

    const styles = createStatisticsStyles(colors);

    const {
        period,
        periodLabel,
        dailyGoal,
        totalCalories,
        averageCalories,
        activeDays,
        mealsLogged,
        mealsBreakdown,
        dailyCalories,
        totalDays,
        changePeriod,
        previousPeriod,
        nextPeriod,
    } = useStatistics();

    function handleBack() {
        navigation.goBack();
    }

    return (
        <SafeAreaView
            style={styles.container}
            edges={['top', 'left', 'right']}
        >

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >

                {/* Header */}

                <StatisticsHeader
                    colors={colors}
                    styles={styles}
                    onBack={handleBack}
                />

                {/* Period selection */}

                <StatisticsPeriod
                    period={period}
                    periodLabel={periodLabel}
                    onPeriodChange={changePeriod}
                    onPrevious={previousPeriod}
                    onNext={nextPeriod}
                    colors={colors}
                    styles={styles}
                />

                {/* Statistics summary */}

                <StatisticsSummary
                    averageCalories={averageCalories}
                    totalCalories={totalCalories}
                    mealsLogged={mealsLogged}
                    activeDays={activeDays}
                    totalDays={totalDays}
                    colors={colors}
                    styles={styles}
                />

                {/* Calories chart */}

                <CaloriesChart
                    dailyCalories={dailyCalories}
                    dailyGoal={dailyGoal}
                    period={period}
                    colors={colors}
                    styles={styles}
                />

                {/* Meals breakdown */}

                <MealsBreakdown
                    mealsBreakdown={mealsBreakdown}
                    colors={colors}
                    styles={styles}
                />

            </ScrollView>

        </SafeAreaView>
    );
}