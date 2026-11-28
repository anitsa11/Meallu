import { ThemeProvider } from '../theme/ThemeContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import DiaryScreen from '../screens/DiaryScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <DiaryScreen />
        <StatusBar style="dark" />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}