import { View } from 'react-native';

export default function MealProgress({
    consumed,
    goal,
    colors,
    styles,
}) {
    const total = Math.max(consumed, goal, 1);

    const normalProgress =
        (Math.min(consumed, goal) / total) * 100;

    const exceededProgress =
        (Math.max(consumed - goal, 0) / total) * 100;

    return (
        <View style={[
            styles.mealProgressTrack,
            {
                backgroundColor: colors.accent,
            },
        ]}>

            <View
                style={[
                    styles.mealProgressFill,
                    {
                        width: `${normalProgress}%`,
                        backgroundColor: colors.primary,
                    },
                ]}
            />

            {exceededProgress > 0 && (
                <View
                    style={[
                        styles.mealProgressFill,
                        {
                            width: `${exceededProgress}%`,
                            backgroundColor: colors.error,
                        },
                    ]}
                />
            )}

        </View>
    );
}