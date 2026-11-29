import { StyleSheet } from 'react-native';

export function createRecipeStyles(colors) {
    return StyleSheet.create({
        section: {
            marginBottom: 24,
        },

        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginHorizontal: 20,
            marginBottom: 16,
        },

        sectionTitle: {
            fontSize: 22,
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

        card: {
            width: 180,
            backgroundColor: colors.surface,
            borderRadius: 20,
            overflow: 'hidden',
        },

        image: {
            width: '100%',
            height: 135,
            backgroundColor: colors.primaryLight,
        },

        imagePlaceholder: {
            justifyContent: 'center',
            alignItems: 'center',
        },

        cardContent: {
            padding: 12,
            gap: 10,
        },

        cardHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
        },

        recipeTitle: {
            flex: 1,
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
        },

        timeContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 5,
        },

        timeText: {
            fontSize: 12,
            color: colors.textSecondary,
        },
    });
}