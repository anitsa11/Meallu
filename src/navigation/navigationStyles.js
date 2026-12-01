import { StyleSheet } from 'react-native';

export function createNavigationStyles(colors) {
    return StyleSheet.create({
        wrapper: {
            backgroundColor: colors.surface,
            borderTopWidth: 1,
            borderTopColor: colors.border,
        },

        container: {
            flexDirection: 'row',
            backgroundColor: colors.surface,
            paddingVertical: 10,
            paddingHorizontal: 8,
        },

        tab: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
        },

        iconContainer: {
            width: 40,
            height: 40,
            borderRadius: 20,
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
        },

        activeIconContainer: {
            backgroundColor: colors.primary,
            borderRadius: 20,
        },



        label: {
            fontSize: 11,
            color: colors.textSecondary,
            marginTop: 5,
        },

        activeLabel: {
            color: colors.primary,
            fontWeight: '600',
        },
    });
}