
import { View, Text } from 'react-native';

export default function ProfileHeader({ styles }) {
    return (
        <View style={styles.header}>
            <Text style={styles.headerTitle}>
                Profile
            </Text>
        </View>
    );
}
