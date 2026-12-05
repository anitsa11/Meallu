import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens

import HomeScreen from '../screens/DiaryScreen';
import CalendarScreen from '../screens/calendar/CalendarScreen';
import DiaryBtnScreen from '../screens/diary/DiaryBtnScreen';
import StatisticsScreen from '../screens/statistics/StatisticsScreen';

// Navigators

import RecipesNavigator from './RecipesNavigator';
import ProfileNavigator from './ProfileNavigator';

// Components

import BottomTabBar from './BottomTabBar';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Bottom navigation

function MainTabs() {
    return (
        <Tab.Navigator
            initialRouteName="Home"
            screenOptions={{ headerShown: false }}
            tabBar={props => <BottomTabBar {...props} />}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
            />

            <Tab.Screen
                name="Calendar"
                component={CalendarScreen}
            />

            <Tab.Screen
                name="Diary"
                component={DiaryBtnScreen}
            />

            <Tab.Screen
                name="Recipes"
                component={RecipesNavigator}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileNavigator}
            />
        </Tab.Navigator>
    );
}

// Main navigation

export default function TabNavigator() {
    return (
        <Stack.Navigator
            initialRouteName="MainTabs"
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}
        >
            <Stack.Screen
                name="MainTabs"
                component={MainTabs}
            />

            <Stack.Screen
                name="Statistics"
                component={StatisticsScreen}
            />
        </Stack.Navigator>
    );
}