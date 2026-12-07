import { View, Text, TouchableOpacity } from 'react-native';
import { ArrowLeft, Leaf } from 'lucide-react-native';

export default function AuthHeader({
    title,
    subtitle,
    icon: Icon,
    onBack,
    colors,
    styles,
}) {
    return (
        <View style={styles.header}>

            {/* Top bar */}

            <View style={styles.topBar}>

                {onBack ? (
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={onBack}
                        accessibilityLabel="Go back"
                        accessibilityRole="button"
                    >
                        <ArrowLeft
                            size={22}
                            color={colors.primary}
                        />
                    </TouchableOpacity>
                ) : (
                    <View style={styles.backButton} />
                )}

                <View style={styles.brand}>
                    <Leaf size={22} color={colors.primary} />

                    <Text style={styles.brandText}>
                        meallu.
                    </Text>
                </View>

            </View>

            {/* Heading */}

            <View style={styles.heading}>
                <View style={styles.headingIcon}>
                    <Icon size={30} color={colors.primary} />
                </View>

                <Text style={styles.title}>
                    {title}
                </Text>

                <Text style={styles.subtitle}>
                    {subtitle}
                </Text>
            </View>

        </View>
    );
}