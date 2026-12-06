import { View, Text } from 'react-native';

export default function GuestGreeting({ styles }) {
    return (
        <View style={styles.greeting}>

            <Text style={styles.greetingTitle}>
                Welcome to Meallu!
            </Text>

            <Text style={styles.greetingSubtitle}>
                Your daily companion for better nutrition.
            </Text>

        </View>
    );
}