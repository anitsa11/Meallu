import { StyleSheet } from 'react-native';

export function createRecipeDetailsStyles(colors) {
    return StyleSheet.create({

        container: {
            flex: 1,
            backgroundColor: colors.background,
        },

        content: {
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 24,
            gap: 22,
        },

        // Header

        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        headerTitle: {
            fontSize: 17,
            fontWeight: '600',
            color: colors.text,
        },

        iconButton: {
            width: 42,
            height: 42,
            borderRadius: 14,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        // Recipe information

        information: {
            gap: 10,
        },

        recipeImage: {
            width: '100%',
            height: 150,
            borderRadius: 20,
            backgroundColor: colors.primaryLight,
        },

        imagePlaceholder: {
            alignItems: 'center',
            justifyContent: 'center',
        },

        category: {
            fontSize: 12,
            fontWeight: '600',
            color: colors.primary,
            textTransform: 'uppercase',
        },

        recipeTitle: {
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
        },

        description: {
            fontSize: 14,
            lineHeight: 22,
            color: colors.textSecondary,
        },

        // Calories and quick add button

        quickAddRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors.surface,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 14,
            marginTop: 6,
            gap: 10,
        },

        quickCalories: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
        },

        quickCaloriesValue: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.primary,
        },

        quickCaloriesLabel: {
            fontSize: 11,
            color: colors.textSecondary,
            marginTop: 3,
        },

        quickAddButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.primary,
            borderRadius: 12,
            minHeight: 44,
            paddingHorizontal: 12,
            paddingVertical: 10,
            gap: 5,
        },

        quickAddButtonText: {
            fontSize: 13,
            fontWeight: '600',
            color: colors.buttonText,
        },

        // Quick information

        informationRow: {
            flexDirection: 'row',
            gap: 10,
            marginTop: 6,
        },

        informationCard: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.surface,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: 16,
            gap: 8,
        },

        informationValue: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
        },

        informationLabel: {
            fontSize: 11,
            color: colors.textSecondary,
        },

        // Common sections

        section: {
            gap: 14,
        },

        sectionTitle: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },

        sectionHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        card: {
            backgroundColor: colors.surface,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 16,
            gap: 16,
        },

        // Nutrition

        nutrientRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        nutrientName: {
            fontSize: 14,
            color: colors.text,
        },

        nutrientValue: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.text,
        },

        nutrientItem: {
            gap: 8,
        },

        progressTrack: {
            height: 8,
            borderRadius: 4,
            backgroundColor: colors.primaryLight,
            overflow: 'hidden',
        },

        progressFill: {
            height: '100%',
            borderRadius: 4,
        },

        // Servings

        servingsContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.surface,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 4,
            gap: 10,
        },

        servingsButton: {
            width: 30,
            height: 30,
            borderRadius: 8,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        servingsValue: {
            minWidth: 20,
            textAlign: 'center',
            fontSize: 15,
            fontWeight: '600',
            color: colors.text,
        },

        disabledButton: {
            opacity: 0.4,
        },

        // Ingredients

        ingredientRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
        },

        ingredientName: {
            flex: 1,
            fontSize: 14,
            color: colors.text,
        },

        ingredientAmount: {
            fontSize: 14,
            color: colors.textSecondary,
        },

        separator: {
            height: 1,
            backgroundColor: colors.border,
        },

        // Instructions

        instructionRow: {
            flexDirection: 'row',
            alignItems: 'flex-start',
            gap: 12,
        },

        stepNumber: {
            width: 30,
            height: 30,
            borderRadius: 15,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
        },

        stepNumberText: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.primary,
        },

        instructionText: {
            flex: 1,
            fontSize: 14,
            lineHeight: 22,
            color: colors.text,
        },

        // Add to diary

        addButton: {
            minHeight: 54,
            borderRadius: 16,
            backgroundColor: colors.primary,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
        },

        addButtonText: {
            fontSize: 16,
            fontWeight: '600',
            color: colors.buttonText,
        },

    });
}