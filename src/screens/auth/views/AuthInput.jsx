import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
} from 'react-native';

import { Eye, EyeOff } from 'lucide-react-native';

export default function AuthInput({
    label,
    placeholder,
    value,
    onChangeText,
    icon: Icon,
    keyboardType = 'default',
    autoCapitalize = 'none',
    isPassword = false,
    error,
    colors,
    styles,
}) {
    const [passwordVisible, setPasswordVisible] = useState(false);

    return (
        <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>
                {label}
            </Text>

            <View style={[
                styles.inputContainer,
                error && styles.inputError,
            ]}>
                <Icon
                    size={20}
                    color={colors.textSecondary}
                />

                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor={colors.textSecondary}
                    value={value}
                    onChangeText={onChangeText}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                    autoCorrect={false}
                    secureTextEntry={
                        isPassword && !passwordVisible
                    }
                    accessibilityLabel={label}
                />

                {isPassword && (
                    <TouchableOpacity
                        onPress={() =>
                            setPasswordVisible(previous => !previous)
                        }
                        accessibilityLabel={
                            passwordVisible
                                ? 'Hide password'
                                : 'Show password'
                        }
                    >
                        {passwordVisible ? (
                            <EyeOff
                                size={20}
                                color={colors.textSecondary}
                            />
                        ) : (
                            <Eye
                                size={20}
                                color={colors.textSecondary}
                            />
                        )}
                    </TouchableOpacity>
                )}
            </View>

            {error ? (
                <Text style={styles.errorText}>
                    {error}
                </Text>
            ) : null}
        </View>
    );
}