import { StyleSheet } from 'react-native';

export function createMenuStyles(colors) {
    return StyleSheet.create({
        container: {
            flexDirection: 'row',
            marginHorizontal: 20,
            marginBottom: 24,
            gap: 12,
        },

        card: {
            flex: 1,
            backgroundColor: colors.surface,
            borderRadius: 24,
            padding: 16,
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
        },

        iconContainer: {
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        title: {
            fontSize: 17,
            fontWeight: '700',
            color: colors.text,
            textAlign: 'center',
        },

        subtitle: {
            fontSize: 12,
            color: colors.textSecondary,
            textAlign: 'center',
        },
    });
}