import { View, TextInput, TouchableOpacity } from 'react-native';
import { Search, X } from 'lucide-react-native';

export default function RecipeSearch({
    value,
    onChangeText,
    colors,
    styles,
}) {
    return (
        <View style={styles.searchContainer}>
            <Search size={22} color={colors.textSecondary} />

            <TextInput
                style={styles.searchInput}
                placeholder="Search recipes..."
                placeholderTextColor={colors.textSecondary}
                value={value}
                onChangeText={onChangeText}
                autoCorrect={false}
            />

            {value.length > 0 && (
                <TouchableOpacity
                    onPress={() => onChangeText('')}
                >
                    <X size={20} color={colors.textSecondary} />
                </TouchableOpacity>
            )}
        </View>
    );
}