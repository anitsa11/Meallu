import { View, Text, TouchableOpacity } from 'react-native';
import { Mail, LockKeyhole } from 'lucide-react-native';

import AuthInput from './AuthInput';
import AuthButton from './AuthButton';

export default function LoginForm({
    values,
    errors,
    onChange,
    onSubmit,
    onForgotPassword,
    isSubmitting = false,
    colors,
    styles,
}) {
    return (
        <View style={styles.form}>
            <AuthInput
                label="Email address"
                placeholder="Enter your email"
                value={values.email}
                onChangeText={value => onChange('email', value)}
                icon={Mail}
                keyboardType="email-address"
                error={errors.email}
                colors={colors}
                styles={styles}
            />

            <AuthInput
                label="Password"
                placeholder="Enter your password"
                value={values.password}
                onChangeText={value => onChange('password', value)}
                icon={LockKeyhole}
                isPassword
                error={errors.password}
                colors={colors}
                styles={styles}
            />

            <TouchableOpacity
                style={styles.forgotPassword}
                onPress={onForgotPassword}
                disabled={isSubmitting}
            >
                <Text style={styles.linkText}>
                    Forgot password?
                </Text>
            </TouchableOpacity>

            <AuthButton
                title={
                    isSubmitting
                        ? 'Logging in...'
                        : 'Log in'
                }
                onPress={onSubmit}
                disabled={isSubmitting}
                styles={styles}
            />
        </View>
    );
}