import { useState } from 'react';
import { Alert, Keyboard } from 'react-native';
import {
    KeyboardAwareScrollView
} from 'react-native-keyboard-aware-scroll-view';

import { SafeAreaView } from 'react-native-safe-area-context';
import { LogIn } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';

import { createAuthStyles } from '../../components/auth/authStyles';

import AuthHeader from './views/AuthHeader';
import LoginForm from './views/LoginForm';
import AuthFooter from './views/AuthFooter';
import ForgotPasswordModal from './forgotPassword/ForgotPasswordModal';

export default function LoginScreen({ navigation }) {
    const { colors } = useTheme();

    const {
        login,
        requiresPasswordLogin
    } = useAuth();

    const styles = createAuthStyles(colors);

    const [values, setValues] = useState({
        email: '',
        password: '',
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [forgotPasswordVisible, setForgotPasswordVisible] = useState(false);

    // Back navigation

    function handleBack() {
        if (isSubmitting || requiresPasswordLogin) {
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

    // Login

    async function handleLogin() {
        if (isSubmitting) {
            return;
        }

        const newErrors = {};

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
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        Keyboard.dismiss();

        setIsSubmitting(true);

        try {
            await login(
                values.email,
                values.password
            );

            // Normal login navigation

            if (!requiresPasswordLogin) {
                navigation.popToTop();
            }

            // After biometric password login,
            // TabNavigator restores the main navigation.

        } catch (error) {

            switch (error.code) {
                case 'auth/invalid-credential':
                case 'auth/user-not-found':
                case 'auth/wrong-password':
                    setErrors({
                        password: 'Invalid email or password',
                    });
                    break;

                case 'auth/invalid-email':
                    setErrors({
                        email: 'Enter a valid email address',
                    });
                    break;

                case 'auth/user-disabled':
                    Alert.alert(
                        'Account disabled',
                        'This account has been disabled.'
                    );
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
                        'Login failed',
                        'Something went wrong. Please try again.'
                    );
            }

        } finally {
            setIsSubmitting(false);
        }
    }

    // Forgot password

    function handleForgotPassword() {
        if (isSubmitting) {
            return;
        }

        Keyboard.dismiss();

        setForgotPasswordVisible(true);
    }

    function handleCloseForgotPassword() {
        setForgotPasswordVisible(false);
    }

    // Register navigation

    function handleRegister() {
        if (!isSubmitting) {
            navigation.replace('Register');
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
                    title="Welcome back!"
                    subtitle="Log in to continue your nutrition journey."
                    icon={LogIn}
                    onBack={
                        requiresPasswordLogin
                            ? undefined
                            : handleBack
                    }
                    colors={colors}
                    styles={styles}
                />

                <LoginForm
                    values={values}
                    errors={errors}
                    onChange={handleChange}
                    onSubmit={handleLogin}
                    onForgotPassword={handleForgotPassword}
                    isSubmitting={isSubmitting}
                    colors={colors}
                    styles={styles}
                />

                <AuthFooter
                    text="Don't have an account?"
                    linkText="Sign up"
                    onPress={handleRegister}
                    styles={styles}
                />

            </KeyboardAwareScrollView>

            {/* Forgot password modal */}

            <ForgotPasswordModal
                visible={forgotPasswordVisible}
                initialEmail={values.email}
                onClose={handleCloseForgotPassword}
            />

        </SafeAreaView>
    );
}