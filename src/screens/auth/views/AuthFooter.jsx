import { View, Text, TouchableOpacity } from 'react-native';

export default function AuthFooter({
    text,
    linkText,
    onPress,
    styles,
}) {
    return (
        <View style={styles.footer}>
            <Text style={styles.footerText}>
                {text}
            </Text>

            <TouchableOpacity onPress={onPress}>
                <Text style={styles.linkText}>
                    {linkText}
                </Text>
            </TouchableOpacity>
        </View>
    );
}