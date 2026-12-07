import { useState } from 'react';
import { Alert, Keyboard } from 'react-native';
import {
    KeyboardAwareScrollView
} from 'react-native-keyboard-aware-scroll-view';

import { SafeAreaView } from 'react-native-safe-area-context';
import { UserRoundPlus } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';

import { createAuthStyles } from '../../components/auth/authStyles';

import AuthHeader from './views/AuthHeader';
import RegisterForm from './views/RegisterForm';
import AuthFooter from './views/AuthFooter';

export default function RegisterScreen({ navigation }) {
    const { colors } = useTheme();

    const {
        register,
        requiresPasswordLogin
    } = useAuth();

    const styles = createAuthStyles(colors);

    const [values, setValues] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Back navigation

    function handleBack() {
        if (isSubmitting) {
            return;
        }

        if (requiresPasswordLogin) {
            navigation.replace('Login');
            return;
        }

        if (navigation.canGoBack()) {
            navigation.goBack();
        }
    }

    // Form changes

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

    // Register

    async function handleRegister() {
        if (isSubmitting) {
            return;
        }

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

        Keyboard.dismiss();

        setIsSubmitting(true);

        try {
            await register(
                values.name,
                values.email,
                values.password
            );

            if (requiresPasswordLogin) {

                Alert.alert(
                    'Registration successful',
                    'Welcome to Meallu!'
                );

            } else {

                Alert.alert(
                    'Registration successful',
                    'Welcome to Meallu!',
                    [
                        {
                            text: 'Continue',
                            onPress: () => navigation.popToTop(),
                        },
                    ]
                );
            }

        } catch (error) {
            switch (error.code) {
                case 'auth/email-already-in-use':
                    setErrors({
                        email: 'This email is already registered',
                    });
                    break;

                case 'auth/invalid-email':
                    setErrors({
                        email: 'Enter a valid email address',
                    });
                    break;

                case 'auth/weak-password':
                    setErrors({
                        password: 'Please choose a stronger password',
                    });
                    break;

                case 'auth/network-request-failed':
                    Alert.alert(
                        'Connection error',
                        'Please check your internet connection.'
                    );
                    break;

                case 'auth/too-many-requests':
                    Alert.alert(
                        'Too many requests',
                        'Please try again later.'
                    );
                    break;

                default:
                    Alert.alert(
                        'Registration failed',
                        'Something went wrong. Please try again.'
                    );
            }

        } finally {
            setIsSubmitting(false);
        }
    }

    // Login navigation

    function handleLogin() {
        if (!isSubmitting) {
            navigation.replace('Login');
        }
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
                    onBack={handleBack}
                    colors={colors}
                    styles={styles}
                />

                <RegisterForm
                    values={values}
                    errors={errors}
                    onChange={handleChange}
                    onSubmit={handleRegister}
                    isSubmitting={isSubmitting}
                    colors={colors}
                    styles={styles}
                />

                <AuthFooter
                    text="Already have an account?"
                    linkText="Log in"
                    onPress={handleLogin}
                    styles={styles}
                />

            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
}