
import { View, Text } from 'react-native';

export default function DiaryHeader({ styles }) {
    return (
        <View style={styles.header}>
            <Text style={styles.headerTitle}>
                Food Diary
            </Text>
        </View>
    );
}
