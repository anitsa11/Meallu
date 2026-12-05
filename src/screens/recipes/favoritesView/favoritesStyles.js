import { StyleSheet } from 'react-native';

export function createFavoritesStyles(colors) {
    return StyleSheet.create({

        // Main container

        container: {
            flex: 1,
            backgroundColor: colors.background,
        },

        content: {
            flexGrow: 1,
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 24,
            gap: 22,
        },

        // Header

        header: {
            gap: 14,
        },

        headerRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        backButton: {
            width: 42,
            height: 42,
            borderRadius: 14,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        headerTitle: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
        },

        headerSubtitle: {
            fontSize: 14,
            lineHeight: 21,
            color: colors.textSecondary,
        },

        // Saved recipes

        sectionHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        sectionTitle: {
            fontSize: 18,
            fontWeight: '600',
            color: colors.text,
        },

        recipesCount: {
            fontSize: 13,
            color: colors.textSecondary,
        },

        // Empty favorites

        emptyContainer: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 20,
            paddingVertical: 40,
            gap: 16,
        },

        emptyIcon: {
            width: 88,
            height: 88,
            borderRadius: 44,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        emptyTitle: {
            fontSize: 22,
            fontWeight: '700',
            color: colors.text,
            textAlign: 'center',
        },

        emptyDescription: {
            fontSize: 14,
            lineHeight: 22,
            color: colors.textSecondary,
            textAlign: 'center',
        },

        // Explore recipes button

        exploreButton: {
            minHeight: 50,
            paddingHorizontal: 28,
            borderRadius: 14,
            backgroundColor: colors.primary,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            marginTop: 8,
        },

        exploreButtonText: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.buttonText,
        },

    });
}