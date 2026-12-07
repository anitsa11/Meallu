import {
    View,
    Text,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
    Fingerprint,
    ShieldCheck,
    LogIn
} from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';

// Styles

import { createBiometricStyles } from './biometricStyles';

export default function BiometricLockScreen({
    user,
    isAuthenticating,
    onUnlock,
    onUsePassword
}) {

    const { colors } = useTheme();
    const styles = createBiometricStyles(colors);

    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.content}>

                {/* App name */}

                <Text style={styles.appName}>
                    Meallu
                </Text>

                {/* Biometric icon */}

                <View style={styles.iconContainer}>
                    <Fingerprint
                        size={64}
                        color={colors.primary}
                        strokeWidth={1.5}
                    />
                </View>

                {/* Welcome */}

                <Text style={styles.title}>
                    Welcome back!
                </Text>

                {user?.displayName && (
                    <Text style={styles.userName}>
                        {user.displayName}
                    </Text>
                )}

                <Text style={styles.description}>
                    Unlock your account using biometric authentication.
                </Text>

                {/* Unlock button */}

                <TouchableOpacity
                    style={[
                        styles.unlockButton,
                        isAuthenticating && styles.disabledButton
                    ]}
                    onPress={onUnlock}
                    disabled={isAuthenticating}
                >
                    {isAuthenticating ? (

                        <ActivityIndicator
                            color={colors.buttonText}
                        />

                    ) : (

                        <>
                            <Fingerprint
                                size={22}
                                color={colors.buttonText}
                            />

                            <Text style={styles.unlockText}>
                                Unlock with biometrics
                            </Text>
                        </>

                    )}
                </TouchableOpacity>

                {/* Password login */}

                <TouchableOpacity
                    style={styles.passwordButton}
                    onPress={onUsePassword}
                    disabled={isAuthenticating}
                >
                    <LogIn
                        size={20}
                        color={colors.primary}
                    />

                    <Text style={styles.passwordText}>
                        Log in with password
                    </Text>

                </TouchableOpacity>

            </View>

            {/* Footer */}

            <View style={styles.footer}>

                <ShieldCheck
                    size={18}
                    color={colors.textSecondary}
                />

                <Text style={styles.footerText}>
                    Your privacy is protected
                </Text>

            </View>

        </SafeAreaView>
    );
}