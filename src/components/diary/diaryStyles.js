
import { StyleSheet } from 'react-native';

export function createDiaryStyles(colors) {
    return StyleSheet.create({
        addButton: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.primary,
            marginHorizontal: 20,
            marginBottom: 24,
            padding: 16,
            borderRadius: 24,
            gap: 12,
        },

        iconContainer: {
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: colors.primaryDark,
            alignItems: 'center',
            justifyContent: 'center',
        },

        textContainer: {
            flex: 1,
        },

        buttonTitle: {
            fontSize: 17,
            fontWeight: '600',
            color: colors.buttonText,
        },

        buttonSubtitle: {
            fontSize: 12,
            color: colors.buttonText,
            opacity: 0.8,
            marginTop: 4,
        },
    });
}
