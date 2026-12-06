import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import {
    ClipboardList,
    UserRoundPlus,
} from 'lucide-react-native';

export default function GuestWelcomeCard({
    colors,
    styles,
    onLogin,
    onRegister,
}) {
    return (
        <View style={styles.welcomeCard}>

            {/* Welcome information */}

            <View style={styles.welcomeHeader}>

                <View style={styles.welcomeInformation}>

                    <Text style={styles.welcomeTitle}>
                        Start your journey
                    </Text>

                    <Text style={styles.welcomeDescription}>
                        Track your meals, discover recipes
                        and build healthier habits.
                    </Text>

                </View>

                <View style={styles.welcomeIcon}>
                    <ClipboardList
                        size={42}
                        color={colors.primary}
                        strokeWidth={1.6}
                    />
                </View>

            </View>

            {/* Register button */}

            <TouchableOpacity
                style={styles.registerButton}
                onPress={onRegister}
                activeOpacity={0.8}
            >
                <UserRoundPlus
                    size={20}
                    color={colors.buttonText}
                />

                <Text style={styles.registerButtonText}>
                    Create account
                </Text>

            </TouchableOpacity>

            {/* Login button */}

            <TouchableOpacity
                style={styles.loginButton}
                onPress={onLogin}
            >
                <Text style={styles.loginText}>
                    Already have an account?{' '}
                    <Text style={styles.loginLink}>
                        Log in
                    </Text>
                </Text>

            </TouchableOpacity>

        </View>
    );
}