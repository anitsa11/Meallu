import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

export default function DailyRecordsScreen() {
    const { colors } = useTheme();

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            <Text style={{ fontSize: 24, color: colors.text }}>
                Food diary
            </Text>
        </SafeAreaView>
    );
}