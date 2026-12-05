import { StatusBar } from 'expo-status-bar';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';

import { ThemeProvider } from '../theme/ThemeContext';
import { CalendarProvider } from '../context/CalendarContext';
import { DiaryProvider } from '../screens/diary/DiaryContext';
import { RecipesProvider } from '../context/RecipesContext';

import TabNavigator from '../navigation/TabNavigator';

export default function App() {
    return (
        <SafeAreaProvider>

            <ThemeProvider>

                <CalendarProvider>

                    <DiaryProvider>

                        <RecipesProvider>

                            <NavigationContainer>
                                <TabNavigator />
                            </NavigationContainer>

                            <StatusBar style="dark" />

                        </RecipesProvider>

                    </DiaryProvider>

                </CalendarProvider>

            </ThemeProvider>

        </SafeAreaProvider>
    );
}