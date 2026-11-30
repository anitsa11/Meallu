import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import BottomTabBar from './BottomTabBar';

import DiaryScreen from '../screens/DiaryScreen';
import CalendarScreen from '../screens/calendar/CalendarScreen';
import DailyRecordsScreen from '../screens/diary/DailyRecordsScreen';
import RecipesScreen from '../screens/recipes/RecipesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
            initialRouteName="Home"
            screenOptions={{
                headerShown: false,
            }}
            tabBar={props => <BottomTabBar {...props} />}
        >
            <Tab.Screen
                name="Home"
                component={DiaryScreen}
            />

            <Tab.Screen
                name="Calendar"
                component={CalendarScreen}
            />

            <Tab.Screen
                name="Diary"
                component={DailyRecordsScreen}
            />

            <Tab.Screen
                name="Recipes"
                component={RecipesScreen}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
            />
        </Tab.Navigator>
    );
}