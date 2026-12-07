import {
    View,
    Text,
    TouchableOpacity,
    Image
} from 'react-native';

import { Pencil, Camera } from 'lucide-react-native';

export default function UserProfile({
    user,
    colors,
    styles,
    photoUri,
    onChangePhoto,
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

            {/* Profile photo */}

            <TouchableOpacity
                style={styles.avatarContainer}
                onPress={onChangePhoto}
                activeOpacity={0.8}
                accessibilityLabel="Change profile photo"
                accessibilityRole="button"
            >
                <View style={styles.avatar}>

                    {photoUri ? (
                        <Image
                            source={{ uri: photoUri }}
                            style={styles.avatarImage}
                            resizeMode="cover"
                        />
                    ) : (
                        <Text style={styles.avatarInitials}>
                            {initials}
                        </Text>
                    )}

                </View>

                <View style={styles.cameraBadge}>
                    <Camera
                        size={16}
                        color={colors.buttonText}
                    />
                </View>

            </TouchableOpacity>

            {/* User information */}

            <Text style={styles.profileName}>
                {name}
            </Text>

            <Text style={styles.profileSubtitle}>
                {user.email}
            </Text>

            {/* Edit profile */}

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