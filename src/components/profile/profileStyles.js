
import { StyleSheet } from 'react-native';

export function createProfileStyles(colors) {
    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
        },

        content: {
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 24,
            gap: 20,
        },

        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        headerTitle: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
        },

        profileCard: {
            alignItems: 'center',
            paddingVertical: 24,
            gap: 12,
        },

        avatar: {
            width: 88,
            height: 88,
            borderRadius: 44,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 4,
        },

        avatarInitials: {
            fontSize: 30,
            fontWeight: '600',
            color: colors.primary,
        },

        profileName: {
            fontSize: 23,
            fontWeight: '700',
            color: colors.text,
            textAlign: 'center',
        },

        profileSubtitle: {
            fontSize: 14,
            color: colors.textSecondary,
            textAlign: 'center',
            lineHeight: 21,
            paddingHorizontal: 16,
        },

        authButtons: {
            width: '100%',
            gap: 12,
            marginTop: 16,
        },

        primaryButton: {
            minHeight: 50,
            borderRadius: 14,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
        },

        primaryButtonText: {
            fontSize: 16,
            fontWeight: '600',
            color: colors.buttonText,
        },

        outlineButton: {
            minHeight: 50,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
        },

        outlineButtonText: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.primary,
        },

        editProfileButton: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            paddingVertical: 10,
            paddingHorizontal: 20,
            marginTop: 4,
            borderRadius: 12,
            backgroundColor: colors.primaryLight,
        },

        menuCard: {
            backgroundColor: colors.surface,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: colors.border,
            paddingHorizontal: 14,
        },

        menuItem: {
            flexDirection: 'row',
            alignItems: 'center',
            minHeight: 64,
            gap: 12,
            paddingVertical: 10,
        },

        menuIcon: {
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        menuItemText: {
            flex: 1,
            fontSize: 15,
            fontWeight: '500',
            color: colors.text,
        },

        menuSeparator: {
            height: 1,
            backgroundColor: colors.border,
            marginLeft: 52,
        },

        versionText: {
            fontSize: 12,
            color: colors.textSecondary,
            textAlign: 'center',
            marginTop: 8,
        },
    });
}
