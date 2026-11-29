import { TouchableOpacity, StyleSheet } from 'react-native';
import { Sun, Leaf, Moon } from 'lucide-react-native';
import { useTheme } from './ThemeContext';

export default function ThemeButton() {
    const { theme, setTheme, colors } = useTheme();

    function changeTheme() {
        if (theme === 'light') {
            setTheme('medium');
        } else if (theme === 'medium') {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    }

    const themeIcons = {
        light: Sun,
        medium: Leaf,
        dark: Moon,
    };

    const ThemeIcon = themeIcons[theme];

    return (
        <TouchableOpacity
            style={[
                styles.button,
                {
                    backgroundColor: theme === 'dark'
                        ? colors.primary
                        : colors.primaryDark,
                },
            ]}
            onPress={changeTheme}
            accessibilityRole="button"
            accessibilityLabel="Change color theme"
        >
            <ThemeIcon size={20} color={colors.buttonText} />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 32,
        height: 32,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
});