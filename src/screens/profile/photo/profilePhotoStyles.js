import { StyleSheet } from 'react-native';

export function createProfilePhotoStyles(colors) {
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

        // Options

        options: {
            gap: 10
        },

        option: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.background,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 14,
            padding: 12,
            gap: 12
        },

        optionIcon: {
            width: 42,
            height: 42,
            borderRadius: 12,
            backgroundColor: colors.primaryLight,
            justifyContent: 'center',
            alignItems: 'center'
        },

        optionText: {
            flex: 1,
            fontSize: 15,
            fontWeight: '600',
            color: colors.text
        },

        // Remove photo

        removeIcon: {
            width: 42,
            height: 42,
            borderRadius: 12,
            backgroundColor: colors.background,
            justifyContent: 'center',
            alignItems: 'center'
        },

        removeText: {
            flex: 1,
            fontSize: 15,
            fontWeight: '600',
            color: colors.error
        },

        // Loading

        loader: {
            marginTop: 16
        },

        // Cancel button

        cancelButton: {
            alignItems: 'center',
            padding: 14,
            marginTop: 16,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: colors.border
        },

        cancelText: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.textSecondary
        }

    });
}