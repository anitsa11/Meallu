import { View, Text } from 'react-native';

export default function RecipeInstructions({
    instructions = [],
    styles,
}) {
    return (
        <View style={styles.section}>

            <Text style={styles.sectionTitle}>
                Instructions
            </Text>

            {instructions.length === 0 && (
                <Text style={styles.description}>
                    Instructions are not available yet.
                </Text>
            )}

            {instructions.map((instruction, index) => (
                <View
                    key={index}
                    style={styles.instructionRow}
                >

                    <View style={styles.stepNumber}>
                        <Text style={styles.stepNumberText}>
                            {index + 1}
                        </Text>
                    </View>

                    <Text style={styles.instructionText}>
                        {instruction}
                    </Text>

                </View>
            ))}

        </View>
    );
}