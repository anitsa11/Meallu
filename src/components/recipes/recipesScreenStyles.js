import { StyleSheet } from 'react-native';

export function createRecipesScreenStyles(colors) {
    return StyleSheet.create({

        // Main screen

        container: {
            flex: 1,
            backgroundColor: colors.background,
        },

        // Fixed content

        fixedContent: {
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 10,
            gap: 20,
            backgroundColor: colors.background,
        },

        // Scrollable content

        scrollArea: {
            flex: 1,
        },

        content: {
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 24,
            gap: 20,
        },

        // Header

        header: {
            gap: 8,
        },

        headerRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        headerTitle: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
        },

        headerSubtitle: {
            fontSize: 14,
            color: colors.textSecondary,
            lineHeight: 21,
        },

        favoritesButton: {
            width: 44,
            height: 44,
            borderRadius: 14,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        // Search

        searchContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.surface,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            paddingHorizontal: 14,
            minHeight: 54,
            gap: 12,
        },

        searchInput: {
            flex: 1,
            fontSize: 15,
            color: colors.text,
            paddingVertical: 12,
        },

        // Section title

        sectionTitle: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },

        // Categories

        categoriesSection: {
            gap: 14,
        },

        categoriesList: {
            flexDirection: 'row',
            gap: 12,
            paddingVertical: 2,
        },

        categoryItem: {
            width: 68,
            alignItems: 'center',
            gap: 8,
        },

        categoryIcon: {
            width: 52,
            height: 52,
            borderRadius: 16,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            alignItems: 'center',
            justifyContent: 'center',
        },

        activeCategoryIcon: {
            backgroundColor: colors.primary,
            borderColor: colors.primary,
        },

        categoryText: {
            fontSize: 12,
            color: colors.textSecondary,
            textAlign: 'center',
            fontWeight: '500',
        },

        activeCategoryText: {
            color: colors.primary,
            fontWeight: '600',
        },

        // Scroll indicator

        scrollIndicatorContainer: {
            alignItems: 'center',
        },

        scrollIndicatorTrack: {
            width: 100,
            height: 4,
            borderRadius: 2,
            backgroundColor: colors.border,
            overflow: 'hidden',
        },

        scrollIndicator: {
            height: 4,
            borderRadius: 2,
            backgroundColor: colors.primary,
        },

    });
}