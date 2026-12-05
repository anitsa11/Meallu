import { View, Text } from 'react-native';

export default function MacroProgress({
    title,
    consumed,
    goal,
    color,
    colors,
    styles,
}) {
    // Nutrition availability

    const hasValue = Number.isFinite(consumed);

    // Progress

    const percentage = hasValue && goal > 0
        ? Math.max(
            0,
            Math.min((consumed / goal) * 100, 100)
        )
        : 0;

    return (
        <View style={styles.macroContainer}>

            <View style={styles.macroHeader}>

                <Text style={styles.macroTitle}>
                    {title}
                </Text>

                <Text style={styles.macroValue}>
                    {hasValue ? Math.round(consumed) : '—'}
                    {' / '}
                    {goal} g
                </Text>

            </View>

            <View style={[
                styles.macroTrack,
                {
                    backgroundColor: colors.accent,
                },
            ]}>

                {hasValue && (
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
                )}

            </View>

        </View>
    );
}