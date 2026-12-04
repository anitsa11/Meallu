import { useState } from 'react';
import { Alert } from 'react-native';
import {
    KeyboardAwareScrollView
} from 'react-native-keyboard-aware-scroll-view';

import { SafeAreaView } from 'react-native-safe-area-context';
import { LogIn } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import { createAuthStyles } from '../../components/auth/authStyles';

import AuthHeader from './views/AuthHeader';
import LoginForm from './views/LoginForm';
import AuthFooter from './views/AuthFooter';

export default function LoginScreen({ navigation }) {
    const { colors } = useTheme();
    const styles = createAuthStyles(colors);

    const [values, setValues] = useState({
        email: '',
        password: '',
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

    function handleLogin() {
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

        Alert.alert(
            'Form validated',
            'Authentication will be connected later.'
        );
    }

    function handleForgotPassword() {
        Alert.alert(
            'Forgot password',
            'Password recovery is coming soon.'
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
                    title="Welcome back!"
                    subtitle="Log in to continue your nutrition journey."
                    icon={LogIn}
                    onBack={() => navigation.goBack()}
                    colors={colors}
                    styles={styles}
                />

                <LoginForm
                    values={values}
                    errors={errors}
                    onChange={handleChange}
                    onSubmit={handleLogin}
                    onForgotPassword={handleForgotPassword}
                    colors={colors}
                    styles={styles}
                />

                <AuthFooter
                    text="Don't have an account?"
                    linkText="Sign up"
                    onPress={() =>
                        navigation.replace('Register')
                    }
                    styles={styles}
                />
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
}