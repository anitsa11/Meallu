import { StatusBar } from 'expo-status-bar';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';

import { ThemeProvider, useTheme } from '../theme/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import { CalendarProvider } from '../context/CalendarContext';
import { DiaryProvider } from '../screens/diary/DiaryContext';
import { RecipesProvider } from '../context/RecipesContext';

import TabNavigator from '../navigation/TabNavigator';

function ThemedStatusBar() {
    const { theme } = useTheme();

    return (
        <StatusBar
            style={theme === 'dark' ? 'light' : 'dark'}
        />
    );
}

export default function App() {
    return (
        <SafeAreaProvider>

            <AuthProvider>

                <ThemeProvider>

                    <CalendarProvider>

                        <DiaryProvider>

                            <RecipesProvider>

                                <NavigationContainer>
                                    <TabNavigator />
                                </NavigationContainer>

                                <ThemedStatusBar />

                            </RecipesProvider>

                        </DiaryProvider>

                    </CalendarProvider>

                </ThemeProvider>

            </AuthProvider>

        </SafeAreaProvider>
    );
}