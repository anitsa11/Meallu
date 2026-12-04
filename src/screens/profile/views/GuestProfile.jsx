
import { View, Text, TouchableOpacity } from 'react-native';
import { UserRound } from 'lucide-react-native';

export default function GuestProfile({
    colors,
    styles,
    onLogin,
    onRegister,
}) {
    return (
        <View style={styles.profileCard}>
            <View style={styles.avatar}>
                <UserRound
                    size={40}
                    color={colors.primary}
                    strokeWidth={1.6}
                />
            </View>

            <Text style={styles.profileName}>
                Welcome to Meallu
            </Text>

            <Text style={styles.profileSubtitle}>
                Your journey to better nutrition starts here.
            </Text>

            <View style={styles.authButtons}>
                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={onLogin}
                    activeOpacity={0.8}
                >
                    <Text style={styles.primaryButtonText}>
                        Log in
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.outlineButton}
                    onPress={onRegister}
                    activeOpacity={0.8}
                >
                    <Text style={styles.outlineButtonText}>
                        Sign up
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
