import { Text, TouchableOpacity } from 'react-native';

export default function AuthButton({
    title,
    onPress,
    styles,
    disabled = false,
}) {
    return (
        <TouchableOpacity
            style={[
                styles.submitButton,
                disabled && styles.disabledButton,
            ]}
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.8}
        >
            <Text style={styles.submitButtonText}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}