import { ThemeProvider } from '../theme/ThemeContext';
import { CalendarProvider } from '../context/CalendarContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

import TabNavigator from '../navigation/TabNavigator';

export default function App() {
    return (
        <SafeAreaProvider>
            <ThemeProvider>
                <CalendarProvider>
                    <NavigationContainer>
                        <TabNavigator />
                    </NavigationContainer>
                    <StatusBar style="dark" />
                </CalendarProvider>
            </ThemeProvider>
        </SafeAreaProvider>
    );
}