import { StyleSheet } from 'react-native';

export function createSecurityStyles(colors) {
    return StyleSheet.create({

        // Modal

        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 24
        },

        container: {
            width: '100%',
            maxWidth: 400,
            backgroundColor: colors.surface,
            borderRadius: 20,
            padding: 20
        },

        // Header

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16
        },

        headerIcon: {
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center'
        },

        closeButton: {
            padding: 6
        },

        title: {
            fontSize: 22,
            fontWeight: '700',
            color: colors.text,
            marginBottom: 6
        },

        description: {
            fontSize: 14,
            color: colors.textSecondary,
            marginBottom: 22
        },

        // Biometric setting

        setting: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.background,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 14,
            padding: 12,
            gap: 10
        },

        settingIcon: {
            width: 42,
            height: 42,
            borderRadius: 12,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center'
        },

        settingContent: {
            flex: 1
        },

        settingTitle: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
            marginBottom: 4
        },

        settingDescription: {
            fontSize: 12,
            color: colors.textSecondary
        },

        // Supported methods

        methods: {
            marginTop: 20,
            gap: 12
        },

        methodsTitle: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.text
        },

        method: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10
        },

        methodText: {
            fontSize: 14,
            color: colors.textSecondary
        },

        unavailableText: {
            fontSize: 13,
            color: colors.error,
            lineHeight: 20,
            marginTop: 16
        },

        // Information

        infoBox: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.primaryLight,
            borderRadius: 12,
            padding: 14,
            marginTop: 20,
            gap: 10
        },

        infoText: {
            flex: 1,
            fontSize: 12,
            lineHeight: 18,
            color: colors.text
        },

        loader: {
            marginVertical: 16
        },

        // Done button

        doneButton: {
            backgroundColor: colors.primary,
            borderRadius: 12,
            alignItems: 'center',
            padding: 14,
            marginTop: 20
        },

        doneText: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.buttonText
        }

    });
}