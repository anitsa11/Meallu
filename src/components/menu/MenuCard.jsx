import { View, Text, TouchableOpacity } from 'react-native';

import { useTheme } from '../../theme/ThemeContext';
import { createMenuStyles } from './menuStyles';

export default function MenuCard({
    title,
    subtitle,
    icon: Icon,
    onPress,
}) {
    const { colors } = useTheme();
    const styles = createMenuStyles(colors);

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={title}
        >
            <View style={styles.iconContainer}>
                <Icon
                    size={28}
                    color={colors.primary}
                />
            </View>

            <Text style={styles.title}>
                {title}
            </Text>

            <Text style={styles.subtitle}>
                {subtitle}
            </Text>
        </TouchableOpacity>
    );
}