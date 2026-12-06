import { Modal, View, Text, TouchableOpacity } from 'react-native';

import {
    Sun,
    Leaf,
    Moon,
    X,
    Circle,
    CheckCircle,
} from 'lucide-react-native';

// Context

import { useTheme } from './ThemeContext';

// Styles

import { createThemeModalStyles } from './themeModalStyles';

// Theme options

const THEME_OPTIONS = [
    {
        id: 'light',
        title: 'Light',
        icon: Sun,
    },
    {
        id: 'medium',
        title: 'Medium',
        icon: Leaf,
    },
    {
        id: 'dark',
        title: 'Dark',
        icon: Moon,
    },
];

export default function ThemeModal({
    visible,
    onClose,
}) {
    const { theme, setTheme, colors } = useTheme();

    const styles = createThemeModalStyles(colors);

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>

                <View style={styles.container}>

                    {/* Header */}

                    <View style={styles.header}>

                        <Text style={styles.title}>
                            Appearance
                        </Text>

                        <TouchableOpacity onPress={onClose}>
                            <X
                                size={22}
                                color={colors.text}
                            />
                        </TouchableOpacity>

                    </View>

                    <Text style={styles.description}>
                        Choose your theme
                    </Text>

                    {/* Theme options */}

                    {THEME_OPTIONS.map(option => {
                        const Icon = option.icon;

                        const selected = theme === option.id;

                        return (
                            <TouchableOpacity
                                key={option.id}
                                style={[
                                    styles.themeOption,
                                    selected && styles.selectedOption,
                                ]}
                                onPress={() => setTheme(option.id)}
                                activeOpacity={0.8}
                            >
                                <Icon
                                    size={22}
                                    color={colors.primary}
                                />

                                <Text style={styles.themeName}>
                                    {option.title}
                                </Text>

                                {selected ? (
                                    <CheckCircle
                                        size={20}
                                        color={colors.primary}
                                    />
                                ) : (
                                    <Circle
                                        size={20}
                                        color={colors.textSecondary}
                                    />
                                )}

                            </TouchableOpacity>
                        );
                    })}

                </View>

            </View>
        </Modal>
    );
}