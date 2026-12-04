import { StyleSheet } from 'react-native';

export function createAuthStyles(colors) {
    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
        },

        scrollContainer: {
            flex: 1,
        },

        content: {
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: 12,
            paddingBottom: 32,
            gap: 20,
        },

        header: {
            gap: 18,
        },

        topBar: {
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

        brand: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
        },

        brandText: {
            fontSize: 24,
            fontWeight: '700',
            color: colors.primary,
        },

        heading: {
            gap: 8,
        },

        headingIcon: {
            width: 60,
            height: 60,
            borderRadius: 20,
            backgroundColor: colors.primaryLight,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 6,
        },

        title: {
            fontSize: 30,
            fontWeight: '700',
            color: colors.text,
        },

        subtitle: {
            fontSize: 15,
            lineHeight: 22,
            color: colors.textSecondary,
        },

        form: {
            gap: 14,
        },

        inputGroup: {
            gap: 8,
        },

        inputLabel: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.text,
        },

        inputContainer: {
            minHeight: 54,
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 14,
            paddingHorizontal: 14,
            gap: 12,
        },

        input: {
            flex: 1,
            fontSize: 15,
            color: colors.text,
            paddingVertical: 12,
        },

        inputError: {
            borderColor: colors.error,
        },

        errorText: {
            fontSize: 12,
            color: colors.error,
        },

        forgotPassword: {
            alignSelf: 'flex-end',
        },

        submitButton: {
            minHeight: 54,
            borderRadius: 14,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 6,
        },

        submitButtonText: {
            fontSize: 16,
            fontWeight: '600',
            color: colors.buttonText,
        },

        disabledButton: {
            opacity: 0.5,
        },

        footer: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
        },

        footerText: {
            fontSize: 14,
            color: colors.textSecondary,
        },

        linkText: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.primary,
        },

        scrollContainer: {
            flex: 1,
        },

        content: {
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: 12,
            paddingBottom: 40,
            gap: 20,
        },
    });
}