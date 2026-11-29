import { ThemeProvider } from '../theme/ThemeContext';
import { CalendarProvider } from '../context/CalendarContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import DiaryScreen from '../screens/DiaryScreen';

export default function App() {
    return (
        <SafeAreaProvider>
            <ThemeProvider>
                <CalendarProvider>

                    <DiaryScreen />
                    <StatusBar style="dark" />

                </CalendarProvider>
            </ThemeProvider>
        </SafeAreaProvider>
    );
}