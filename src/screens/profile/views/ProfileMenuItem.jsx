
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';

export default function ProfileMenuItem({
    title,
    icon: Icon,
    colors,
    styles,
    onPress,
    destructive = false,
}) {
    const iconColor = destructive
        ? colors.error
        : colors.primary;

    return (
        <TouchableOpacity
            style={styles.menuItem}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.menuIcon}>
                <Icon
                    size={21}
                    color={iconColor}
                    strokeWidth={1.8}
                />
            </View>

            <Text style={[
                styles.menuItemText,
                destructive && { color: colors.error },
            ]}>
                {title}
            </Text>

            {!destructive && (
                <ChevronRight
                    size={19}
                    color={colors.textSecondary}
                />
            )}
        </TouchableOpacity>
    );
}
