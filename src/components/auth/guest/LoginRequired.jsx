import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import {
    LockKeyhole,
    LogIn,
    UserRoundPlus,
} from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';

// Styles

import { createLoginRequiredStyles } from './loginRequiredStyles';

export default function LoginRequired({
    title = 'Make it personal',
    description = 'Log in or create an account to continue your nutrition journey.',
    icon: Icon = LockKeyhole,
    onLogin,
    onRegister,
}) {

    const { colors } = useTheme();

    const styles = createLoginRequiredStyles(colors);

    return (
        <View style={styles.container}>

            {/* Icon */}

            <View style={styles.iconContainer}>
                <Icon
                    size={42}
                    color={colors.primary}
                    strokeWidth={1.7}
                />
            </View>

            {/* Information */}

            <Text style={styles.title}>
                {title}
            </Text>

            <Text style={styles.description}>
                {description}
            </Text>

            {/* Buttons */}

            <View style={styles.buttonsContainer}>

                {/* Login */}

                <TouchableOpacity
                    style={styles.loginButton}
                    onPress={onLogin}
                    activeOpacity={0.8}
                >
                    <LogIn
                        size={21}
                        color={colors.buttonText}
                    />

                    <Text style={styles.loginButtonText}>
                        Log in
                    </Text>

                </TouchableOpacity>

                {/* Register */}

                <TouchableOpacity
                    style={styles.registerButton}
                    onPress={onRegister}
                    activeOpacity={0.8}
                >
                    <UserRoundPlus
                        size={21}
                        color={colors.primary}
                    />

                    <Text style={styles.registerButtonText}>
                        Create account
                    </Text>

                </TouchableOpacity>

            </View>

            {/* Footer */}

            <Text style={styles.footerText}>
                Start your nutrition journey with Meallu.
            </Text>

        </View>
    );
}