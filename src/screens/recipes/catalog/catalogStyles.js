import { StyleSheet } from 'react-native';

export function createCatalogStyles(colors) {
    return StyleSheet.create({

        // Sections

        recipeSection: {
            gap: 14,
        },

        sectionTitle: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },

        recipeSectionHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        seeAllText: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.primary,
        },

        // Recipe cards

        recipeCard: {
            flex: 1,
            backgroundColor: colors.surface,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: colors.border,
            overflow: 'hidden',
        },

        featuredImage: {
            width: '100%',
            aspectRatio: 16 / 9,
            resizeMode: 'cover',
        },

        catalogImage: {
            width: '100%',
            aspectRatio: 4 / 3,
            resizeMode: 'cover',
        },

        imagePlaceholder: {
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        recipeContent: {
            padding: 16,
            gap: 10,
        },

        catalogContent: {
            flex: 1,
            padding: 10,
            gap: 10,
        },

        recipeTitleRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
        },

        recipeTitleContainer: {
            flex: 1,
        },

        featuredTitle: {
            fontSize: 19,
            fontWeight: '700',
            color: colors.text,
        },

        catalogTitle: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.text,
        },

        recipeDescription: {
            fontSize: 13,
            color: colors.textSecondary,
            lineHeight: 20,
        },

        // Calories and cooking time

        recipeMeta: {
            flexDirection: 'row',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
        },

        recipeMetaItem: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
        },

        recipeMetaText: {
            fontSize: 13,
            color: colors.textSecondary,
        },

        catalogMetaText: {
            fontSize: 11,
            color: colors.textSecondary,
        },

        // Recipe grid

        recipeGrid: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            rowGap: 14,
        },

        recipeGridItem: {
            width: '48%',
        },

        // Empty state

        emptyRecipes: {
            alignItems: 'center',
            paddingVertical: 30,
            gap: 8,
        },

        emptyRecipesTitle: {
            fontSize: 17,
            fontWeight: '600',
            color: colors.text,
        },

        // Back to overview

        catalogBackButton: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
        },

    });
}