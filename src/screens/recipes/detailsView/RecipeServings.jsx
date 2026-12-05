import { View, Text, TouchableOpacity } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';

export default function RecipeServings({
    servings,
    onChange,
    colors,
    styles,
}) {
    return (
        <View style={styles.servingsContainer}>

            <TouchableOpacity
                style={[
                    styles.servingsButton,
                    servings <= 1 && styles.disabledButton,
                ]}
                disabled={servings <= 1}
                onPress={() => onChange(servings - 1)}
            >
                <Minus
                    size={18}
                    color={colors.primary}
                />
            </TouchableOpacity>

            <Text style={styles.servingsValue}>
                {servings}
            </Text>

            <TouchableOpacity
                style={styles.servingsButton}
                onPress={() => onChange(servings + 1)}
            >
                <Plus
                    size={18}
                    color={colors.primary}
                />
            </TouchableOpacity>

        </View>
    );
}