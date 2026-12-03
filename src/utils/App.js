
import { ThemeProvider } from '../theme/ThemeContext';
import { CalendarProvider } from '../context/CalendarContext';
import { DiaryProvider } from '../screens/diary/DiaryContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

import TabNavigator from '../navigation/TabNavigator';

export default function App() {
    return (
        <SafeAreaProvider>
            <ThemeProvider>
                <CalendarProvider>
                    <DiaryProvider>
                        <NavigationContainer>
                            <TabNavigator />
                        </NavigationContainer>
                        <StatusBar style="dark" />
                    </DiaryProvider>
                </CalendarProvider>
            </ThemeProvider>
        </SafeAreaProvider>
    );
}
