import { useState, useEffect } from 'react';

import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    ActivityIndicator,
    Platform,
    Alert,
    Keyboard,
} from 'react-native';

import {
    X,
    KeyRound,
    Mail,
    Send,
} from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';
import { useAuth } from '../../../context/AuthContext';

// Styles

import { createForgotPasswordStyles } from './forgotPasswordStyles';

export default function ForgotPasswordModal({
    visible,
    initialEmail = '',
    onClose,
}) {
    const { colors } = useTheme();
    const { forgotPassword } = useAuth();

    const styles = createForgotPasswordStyles(colors);

    // State

    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [isSending, setIsSending] = useState(false);

    // Reset modal

    useEffect(() => {
        if (visible) {
            setEmail(initialEmail);
            setError('');
        }
    }, [visible, initialEmail]);

    // Change email

    function handleChangeEmail(value) {
        setEmail(value);
        setError('');
    }

    // Close modal

    function handleClose() {
        if (!isSending) {
            Keyboard.dismiss();
            onClose();
        }
    }

    // Success message

    function showSuccess() {
        Keyboard.dismiss();

        onClose();

        Alert.alert(
            'Password reset',
            'If an account exists with this email address, you will receive a password reset link. Please check your inbox and spam folder.'
        );
    }

    // Send password reset email

    async function handleSend() {
        if (isSending) {
            return;
        }

        const trimmedEmail = email.trim();

        // Validation

        if (!trimmedEmail) {
            setError('Please enter your email address.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
            setError('Please enter a valid email address.');
            return;
        }

        setIsSending(true);

        try {
            await forgotPassword(trimmedEmail);

            showSuccess();

        } catch (error) {

            switch (error.code) {
                case 'auth/invalid-email':
                    setError('Please enter a valid email address.');
                    break;

                case 'auth/user-not-found':
                    showSuccess();
                    break;

                case 'auth/too-many-requests':
                    setError('Too many requests. Please try again later.');
                    break;

                case 'auth/network-request-failed':
                    setError('Please check your internet connection.');
                    break;

                default:
                    setError('Something went wrong. Please try again.');
                    break;
            }

        } finally {
            setIsSending(false);
        }
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={handleClose}
        >
            <KeyboardAvoidingView
                style={styles.overlay}
                behavior={
                    Platform.OS === 'ios'
                        ? 'padding'
                        : 'height'
                }
            >

                <View style={styles.container}>

                    {/* Close button */}

                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={handleClose}
                        disabled={isSending}
                    >
                        <X
                            size={22}
                            color={colors.text}
                        />
                    </TouchableOpacity>

                    {/* Header */}

                    <View style={styles.iconContainer}>
                        <KeyRound
                            size={32}
                            color={colors.primary}
                        />
                    </View>

                    <Text style={styles.title}>
                        Forgot password?
                    </Text>

                    <Text style={styles.description}>
                        Enter your email address and we'll send
                        you a link to reset your password.
                    </Text>

                    {/* Email input */}

                    <Text style={styles.label}>
                        Email address
                    </Text>

                    <View style={[
                        styles.inputContainer,
                        error && { borderColor: colors.error },
                    ]}>

                        <Mail
                            size={20}
                            color={colors.textSecondary}
                        />

                        <TextInput
                            style={styles.input}
                            value={email}
                            onChangeText={handleChangeEmail}
                            placeholder="Enter your email"
                            placeholderTextColor={colors.textSecondary}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            editable={!isSending}
                        />

                    </View>

                    {/* Error message */}

                    {error ? (
                        <Text style={styles.error}>
                            {error}
                        </Text>
                    ) : null}

                    {/* Send button */}

                    <TouchableOpacity
                        style={[
                            styles.sendButton,
                            isSending && styles.disabledButton,
                        ]}
                        onPress={handleSend}
                        disabled={isSending}
                        activeOpacity={0.8}
                    >

                        {isSending ? (
                            <ActivityIndicator
                                size="small"
                                color={colors.buttonText}
                            />
                        ) : (
                            <Send
                                size={20}
                                color={colors.buttonText}
                            />
                        )}

                        <Text style={styles.sendButtonText}>
                            {isSending
                                ? 'Sending...'
                                : 'Send reset link'}
                        </Text>

                    </TouchableOpacity>

                    {/* Back to login */}

                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={handleClose}
                        disabled={isSending}
                    >
                        <Text style={styles.backButtonText}>
                            Back to login
                        </Text>
                    </TouchableOpacity>

                </View>

            </KeyboardAvoidingView>
        </Modal>
    );
}