import { Text, TouchableOpacity } from 'react-native';
import { NotebookPen } from 'lucide-react-native';

export default function AddRecipeButton({
    onPress,
    colors,
    styles,
}) {
    return (
        <TouchableOpacity
            style={styles.addButton}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <NotebookPen
                size={22}
                color={colors.buttonText}
            />

            <Text style={styles.addButtonText}>
                Add to diary
            </Text>

        </TouchableOpacity>
    );
}