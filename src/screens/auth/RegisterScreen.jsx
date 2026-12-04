import { useState } from 'react';
import { Alert } from 'react-native';
import {
    KeyboardAwareScrollView
} from 'react-native-keyboard-aware-scroll-view';

import { SafeAreaView } from 'react-native-safe-area-context';
import { UserRoundPlus } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import { createAuthStyles } from '../../components/auth/authStyles';

import AuthHeader from './views/AuthHeader';
import RegisterForm from './views/RegisterForm';
import AuthFooter from './views/AuthFooter';

export default function RegisterScreen({ navigation }) {
    const { colors } = useTheme();
    const styles = createAuthStyles(colors);

    const [values, setValues] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});

    function handleChange(field, value) {
        setValues(previous => ({
            ...previous,
            [field]: value,
        }));

        setErrors(previous => ({
            ...previous,
            [field]: '',
        }));
    }

    function handleRegister() {
        const newErrors = {};

        if (!values.name.trim()) {
            newErrors.name = 'Full name is required';
        }

        if (!values.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                values.email.trim()
            )
        ) {
            newErrors.email = 'Enter a valid email address';
        }

        if (!values.password) {
            newErrors.password = 'Password is required';
        } else if (values.password.length < 8) {
            newErrors.password =
                'Password must contain at least 8 characters';
        }

        if (!values.confirmPassword) {
            newErrors.confirmPassword =
                'Please confirm your password';
        } else if (
            values.password !== values.confirmPassword
        ) {
            newErrors.confirmPassword =
                'Passwords do not match';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        Alert.alert(
            'Form validated',
            'Registration will be connected later.'
        );
    }

    return (
        <SafeAreaView
            style={styles.container}
            edges={['top', 'left', 'right']}
        >
            <KeyboardAwareScrollView
                style={styles.scrollContainer}
                contentContainerStyle={styles.content}
                enableOnAndroid={true}
                enableAutomaticScroll={true}
                extraScrollHeight={24}
                extraHeight={100}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="none"
                showsVerticalScrollIndicator={false}
            >
                <AuthHeader
                    title="Create your account"
                    subtitle="Start building healthier habits with Meallu."
                    icon={UserRoundPlus}
                    onBack={() => navigation.goBack()}
                    colors={colors}
                    styles={styles}
                />

                <RegisterForm
                    values={values}
                    errors={errors}
                    onChange={handleChange}
                    onSubmit={handleRegister}
                    colors={colors}
                    styles={styles}
                />

                <AuthFooter
                    text="Already have an account?"
                    linkText="Log in"
                    onPress={() =>
                        navigation.replace('Login')
                    }
                    styles={styles}
                />
            </KeyboardAwareScrollView>
        </SafeAreaView>

    );
}