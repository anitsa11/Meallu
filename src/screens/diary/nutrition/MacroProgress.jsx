
import { View, Text } from 'react-native';

export default function MacroProgress({
    title,
    consumed,
    goal,
    color,
    colors,
    styles,
}) {
    const percentage = goal > 0
        ? Math.min((consumed / goal) * 100, 100)
        : 0;

    return (
        <View style={styles.macroContainer}>
            <View style={styles.macroHeader}>
                <Text style={styles.macroTitle}>
                    {title}
                </Text>

                <Text style={styles.macroValue}>
                    {Math.round(consumed)} / {goal} g
                </Text>
            </View>

            <View style={styles.macroTrack}>
                <View
                    style={[
                        styles.macroFill,
                        {
                            width: `${percentage}%`,
                            backgroundColor: consumed > goal
                                ? colors.error
                                : color,
                        },
                    ]}
                />
            </View>
        </View>
    );
}
