import {
    ScrollView,
    View,
    ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { ChartNoAxesColumn } from 'lucide-react-native';

// Context

import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';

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

import LoginRequired from '../../components/auth/guest/LoginRequired';

export default function StatisticsScreen({ navigation }) {

    const { colors } = useTheme();
    const { user, loading } = useAuth();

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

    // Back

    function handleBack() {
        navigation.goBack();
    }

    // Login

    function handleLogin() {
        navigation.navigate('MainTabs', {
            screen: 'Profile',
            params: {
                screen: 'Login',
            },
        });
    }

    // Register

    function handleRegister() {
        navigation.navigate('MainTabs', {
            screen: 'Profile',
            params: {
                screen: 'Register',
            },
        });
    }

    // Loading authentication

    if (loading) {
        return (
            <SafeAreaView
                style={styles.container}
                edges={['top', 'left', 'right']}
            >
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

            </SafeAreaView>
        );
    }

    // Guest user

    if (!user) {
        return (
            <SafeAreaView
                style={styles.container}
                edges={['top', 'left', 'right', 'bottom']}
            >
                <View style={{ paddingHorizontal: 20 }}>

                    <StatisticsHeader
                        colors={colors}
                        styles={styles}
                        onBack={handleBack}
                    />

                </View>

                <LoginRequired
                    title="Track your progress"
                    description="Log in or create an account to discover your weekly and monthly nutrition statistics and follow your progress."
                    icon={ChartNoAxesColumn}
                    onLogin={handleLogin}
                    onRegister={handleRegister}
                />

            </SafeAreaView>
        );
    }

    // Registered user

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