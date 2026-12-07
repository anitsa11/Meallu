import {
    Modal,
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import { X, Utensils } from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';

// Styles

import { createAboutStyles } from './aboutStyles';

export default function AboutModal({
    visible,
    onClose,
}) {
    const { colors } = useTheme();

    const styles = createAboutStyles(colors);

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

                        <Text style={styles.headerTitle}>
                            About Meallu
                        </Text>

                        <TouchableOpacity onPress={onClose}>
                            <X
                                size={24}
                                color={colors.textSecondary}
                            />
                        </TouchableOpacity>

                    </View>

                    {/* Application information */}

                    <View style={styles.content}>

                        <View style={styles.iconContainer}>
                            <Utensils
                                size={36}
                                color={colors.primary}
                                strokeWidth={1.8}
                            />
                        </View>

                        <Text style={styles.appName}>
                            Meallu
                        </Text>

                        <Text style={styles.subtitle}>
                            Your daily nutrition companion
                        </Text>

                        <Text style={styles.description}>
                            Track your meals, discover delicious
                            recipes and build healthier eating habits.
                        </Text>

                        <Text style={styles.version}>
                            Version 1.0.0
                        </Text>

                    </View>

                    <View style={styles.divider} />

                    {/* Developer information */}

                    <View style={styles.developerContainer}>

                        <Text style={styles.developerText}>
                            Developed by Anitsa Kalinova
                        </Text>

                        <Text style={styles.developerText}>
                            SoftUni · React Native Project
                        </Text>

                    </View>

                    {/* Close button */}

                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={onClose}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.closeButtonText}>
                            Close
                        </Text>

                    </TouchableOpacity>

                </View>

            </View>

        </Modal>
    );
}