import { StyleSheet } from 'react-native';

export function createThemeModalStyles(colors) {
    return StyleSheet.create({
        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            justifyContent: 'center',
            padding: 24,
        },

        container: {
            backgroundColor: colors.surface,
            borderRadius: 20,
            padding: 20,
        },

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
        },

        title: {
            fontSize: 22,
            fontWeight: '700',
            color: colors.text,
        },

        description: {
            fontSize: 14,
            color: colors.textSecondary,
            marginBottom: 20,
        },

        themeOption: {
            flexDirection: 'row',
            alignItems: 'center',
            padding: 14,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: colors.border,
            marginBottom: 10,
            gap: 12,
        },

        selectedOption: {
            backgroundColor: colors.primaryLight,
            borderColor: colors.primary,
        },

        themeName: {
            flex: 1,
            fontSize: 16,
            fontWeight: '500',
            color: colors.text,
        },
    });
}