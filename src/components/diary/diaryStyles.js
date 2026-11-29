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
            gap: 14,
        },

        iconContainer: {
            width: 46,
            height: 46,
            borderRadius: 23,
            backgroundColor: `${colors.buttonText}30`,
            justifyContent: 'center',
            alignItems: 'center',
        },

        textContainer: {
            flex: 1,
        },

        buttonTitle: {
            fontSize: 18,
            fontWeight: '700',
            color: colors.buttonText,
        },

        buttonSubtitle: {
            fontSize: 13,
            color: colors.buttonText,
            marginTop: 4,
        },
    });
}