import { View, Text, TouchableOpacity } from 'react-native';

import {
    ArrowLeft,
    ChartNoAxesCombined,
} from 'lucide-react-native';

export default function StatisticsHeader({
    colors,
    styles,
    onBack,
}) {
    return (
        <View style={styles.header}>

            <View style={styles.headerRow}>

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={onBack}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityLabel="Go back"
                >
                    <ArrowLeft
                        size={22}
                        color={colors.text}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>
                    Statistics
                </Text>

                <View style={styles.headerIcon}>
                    <ChartNoAxesCombined
                        size={24}
                        color={colors.primary}
                    />
                </View>

            </View>

            <Text style={styles.headerSubtitle}>
                Track your nutrition progress
            </Text>

        </View>
    );
}