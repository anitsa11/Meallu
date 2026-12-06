import { View, Text, TouchableOpacity } from 'react-native';
import { Pencil } from 'lucide-react-native';

export default function UserProfile({
    user,
    colors,
    styles,
    onEditProfile,
}) {
    const name = user.displayName?.trim() || 'Meallu User';

    const initials = name
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word.charAt(0).toUpperCase())
        .join('');

    return (
        <View style={styles.profileCard}>
            <View style={styles.avatar}>
                <Text style={styles.avatarInitials}>
                    {initials}
                </Text>
            </View>

            <Text style={styles.profileName}>
                {name}
            </Text>

            <Text style={styles.profileSubtitle}>
                {user.email}
            </Text>

            <TouchableOpacity
                style={styles.editProfileButton}
                onPress={onEditProfile}
            >
                <Pencil
                    size={16}
                    color={colors.primary}
                />

                <Text style={styles.outlineButtonText}>
                    Edit profile
                </Text>
            </TouchableOpacity>
        </View>
    );
}