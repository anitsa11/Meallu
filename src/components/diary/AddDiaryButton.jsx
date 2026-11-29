import { View, Text, TouchableOpacity } from 'react-native';
import { Plus, ChevronRight } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import { createDiaryStyles } from './diaryStyles';

export default function AddDiaryButton({ onPress }) {
    const { colors } = useTheme();
    const styles = createDiaryStyles(colors);

    return (
        <TouchableOpacity
            style={styles.addButton}
            onPress={onPress}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Add to diary"
        >
            <View style={styles.iconContainer}>
                <Plus
                    size={28}
                    color={colors.buttonText}
                />
            </View>

            <View style={styles.textContainer}>
                <Text style={styles.buttonTitle}>
                    Add to diary
                </Text>

                <Text style={styles.buttonSubtitle}>
                    Log your food and drinks
                </Text>
            </View>

            <ChevronRight
                size={24}
                color={colors.buttonText}
            />
        </TouchableOpacity>
    );
}