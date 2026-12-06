import { View } from 'react-native';
import {
    UserRound,
    Mail,
    LockKeyhole,
} from 'lucide-react-native';

import AuthInput from './AuthInput';
import AuthButton from './AuthButton';

export default function RegisterForm({
    values,
    errors,
    onChange,
    onSubmit,
    isSubmitting = false,
    colors,
    styles,
}) {
    return (
        <View style={styles.form}>
            <AuthInput
                label="Full name"
                placeholder="Enter your name"
                value={values.name}
                onChangeText={value => onChange('name', value)}
                icon={UserRound}
                autoCapitalize="words"
                error={errors.name}
                colors={colors}
                styles={styles}
            />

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
                placeholder="Create a password"
                value={values.password}
                onChangeText={value => onChange('password', value)}
                icon={LockKeyhole}
                isPassword
                error={errors.password}
                colors={colors}
                styles={styles}
            />

            <AuthInput
                label="Confirm password"
                placeholder="Repeat your password"
                value={values.confirmPassword}
                onChangeText={value =>
                    onChange('confirmPassword', value)
                }
                icon={LockKeyhole}
                isPassword
                error={errors.confirmPassword}
                colors={colors}
                styles={styles}
            />

            <AuthButton
                title={
                    isSubmitting
                        ? 'Creating account...'
                        : 'Create account'
                }
                onPress={onSubmit}
                disabled={isSubmitting}
                styles={styles}
            />
        </View>
    );
}