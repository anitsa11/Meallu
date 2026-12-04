import { StyleSheet } from 'react-native';

export function createRecipeStyles(colors) {
    return StyleSheet.create({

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

        imageContainer: {
            position: 'relative',
        },

        image: {
            width: '100%',
            height: 110,
            resizeMode: 'cover',
            backgroundColor: colors.primaryLight,
        },

        favoriteButton: {
            position: 'absolute',
            top: 8,
            right: 8,
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
        },

        content: {
            padding: 12,
            gap: 6,
        },

        title: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
        },

        durationContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 5,
        },

        duration: {
            fontSize: 12,
            color: colors.textSecondary,
        },

        durationText: {
            fontSize: 12,
            color: colors.textSecondary,
        },

    });
}