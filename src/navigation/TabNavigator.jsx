import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/DiaryScreen';
import CalendarScreen from '../screens/calendar/CalendarScreen';
import DiaryBtnScreen from '../screens/diary/DiaryBtnScreen';
import RecipesScreen from '../screens/recipes/RecipesScreen';
import ProfileNavigator from './ProfileNavigator';

import BottomTabBar from './BottomTabBar';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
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
                component={RecipesScreen}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileNavigator}
            />
        </Tab.Navigator>
    );
}
