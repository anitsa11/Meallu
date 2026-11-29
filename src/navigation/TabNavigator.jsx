import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { House, CalendarDays, NotebookPen, BookOpen, UserRound } from 'lucide-react-native';

import { useTheme } from '../theme/ThemeContext';

import DiaryScreen from '../screens/DiaryScreen';
import CalendarScreen from '../screens/calendar/CalendarScreen';
import DailyRecordsScreen from '../screens/diary/DailyRecordsScreen';
import RecipesScreen from '../screens/recipes/RecipesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    const { colors } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={DiaryScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <House color={color} size={size} />
                    ),
                }}
            />

            <Tab.Screen
                name="Calendar"
                component={CalendarScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <CalendarDays color={color} size={size} />
                    ),
                }}
            />

            <Tab.Screen
                name="Diary"
                component={DailyRecordsScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <NotebookPen color={color} size={size} />
                    ),
                }}
            />

            <Tab.Screen
                name="Recipes"
                component={RecipesScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <BookOpen color={color} size={size} />
                    ),
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <UserRound color={color} size={size} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}