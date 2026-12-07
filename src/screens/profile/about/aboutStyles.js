import { StyleSheet } from 'react-native';

export function createAboutStyles(colors) {
    return StyleSheet.create({

        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 24,
        },

        container: {
            width: '100%',
            maxWidth: 380,
            backgroundColor: colors.surface,
            borderRadius: 24,
            padding: 22,
        },

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
        },

        headerTitle: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },

        content: {
            alignItems: 'center',
        },

        iconContainer: {
            width: 76,
            height: 76,
            borderRadius: 22,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 14,
        },

        appName: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
        },

        subtitle: {
            fontSize: 14,
            color: colors.textSecondary,
            marginTop: 6,
            textAlign: 'center',
        },

        description: {
            fontSize: 15,
            color: colors.text,
            textAlign: 'center',
            lineHeight: 23,
            marginTop: 18,
        },

        version: {
            fontSize: 13,
            color: colors.textSecondary,
            marginTop: 16,
        },

        divider: {
            height: 1,
            backgroundColor: colors.border,
            marginVertical: 20,
        },

        developerContainer: {
            alignItems: 'center',
            gap: 5,
        },

        developerText: {
            fontSize: 13,
            color: colors.textSecondary,
            textAlign: 'center',
        },

        closeButton: {
            backgroundColor: colors.primary,
            borderRadius: 14,
            paddingVertical: 14,
            alignItems: 'center',
            marginTop: 24,
        },

        closeButtonText: {
            fontSize: 16,
            fontWeight: '600',
            color: colors.buttonText,
        },

    });
}