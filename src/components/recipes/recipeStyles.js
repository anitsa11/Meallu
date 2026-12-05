import { StyleSheet } from 'react-native';

export function createRecipeStyles(colors) {
    return StyleSheet.create({

        // Recommended recipes section

        section: {
            marginBottom: 24,
            gap: 14,
        },

        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
        },

        sectionTitle: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },

        sectionSubtitle: {
            fontSize: 13,
            color: colors.textSecondary,
            marginTop: 4,
        },

        seeAllButton: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
        },

        seeAllText: {
            fontSize: 13,
            fontWeight: '600',
            color: colors.calendarAccent,
        },

        list: {
            paddingHorizontal: 20,
            gap: 12,
        },

        // Recipe card

        card: {
            width: 170,
            backgroundColor: colors.surface,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: colors.border,
            overflow: 'hidden',
        },

        image: {
            width: '100%',
            height: 110,
            resizeMode: 'cover',
            backgroundColor: colors.primaryLight,
        },

        imagePlaceholder: {
            alignItems: 'center',
            justifyContent: 'center',
        },

        // Card content

        cardContent: {
            padding: 12,
            gap: 10,
        },

        cardHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
        },

        recipeTitle: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
        },

        // Recipe information

        recipeInfoRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 6,
        },

        timeContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
        },

        timeText: {
            fontSize: 11,
            color: colors.textSecondary,
        },

        caloriesContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
        },

        caloriesText: {
            fontSize: 11,
            fontWeight: '600',
            color: colors.primary,
        },

    });
}