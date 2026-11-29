import { View, Text, StyleSheet } from 'react-native';
import { Heart } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';
import ThemeButton from '../../theme/ThemeButton';

export default function HomeHeader() {
    const { colors } = useTheme();

    return (
        <View style={styles.header}>
            <Text style={[styles.logo, { color: colors.primary }]}>
                Meallu.
            </Text>

            <View style={styles.actions}>
                <Heart size={26} color={colors.primary} />
                <ThemeButton />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 24,
        paddingHorizontal: 20,
    },
    logo: {
        fontSize: 32,
        fontWeight: '800',
        letterSpacing: -1,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
});