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
} from 'react-native';

import {
    X,
    UserRound,
    Mail,
    LockKeyhole,
    Check,
} from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';
import { useAuth } from '../../../context/AuthContext';

// Styles

import { createPersonalInformationStyles } from './personalInformationStyles';

export default function PersonalInformationModal({
    visible,
    onClose,
}) {
    const { colors } = useTheme();
    const { user, updateName } = useAuth();

    const styles = createPersonalInformationStyles(colors);

    // State

    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Reset modal

    useEffect(() => {
        if (visible) {
            setName(user?.displayName || '');
            setError('');
        }
    }, [visible, user?.displayName]);

    // User initials

    const initials = name.trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word.charAt(0).toUpperCase())
        .join('');

    // Change name

    function handleChangeName(value) {
        setName(value);
        setError('');
    }

    // Close modal

    function handleClose() {
        if (!isSaving) {
            onClose();
        }
    }

    // Save profile

    async function handleSave() {
        if (isSaving || !user) {
            return;
        }

        const updatedName = name.trim();

        if (!updatedName) {
            setError('Please enter your name.');
            return;
        }

        setIsSaving(true);

        try {
            await updateName(updatedName);

            onClose();

            Alert.alert(
                'Profile updated',
                'Your personal information has been saved.'
            );

        } catch (error) {
            console.error('Profile update error:', error);

            Alert.alert(
                'Unable to save profile',
                'Please try saving your changes again.'
            );

        } finally {
            setIsSaving(false);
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

                    {/* Header */}

                    <View style={styles.header}>

                        <Text style={styles.title}>
                            Personal information
                        </Text>

                        <TouchableOpacity
                            onPress={handleClose}
                            disabled={isSaving}
                        >
                            <X
                                size={22}
                                color={colors.text}
                            />
                        </TouchableOpacity>

                    </View>

                    {/* Avatar */}

                    <View style={styles.avatarContainer}>

                        <View style={styles.avatar}>

                            {initials ? (
                                <Text style={styles.initials}>
                                    {initials}
                                </Text>
                            ) : (
                                <UserRound
                                    size={32}
                                    color={colors.primary}
                                />
                            )}

                        </View>

                    </View>

                    {/* Full name */}

                    <Text style={styles.label}>
                        Full name
                    </Text>

                    <View style={[
                        styles.inputContainer,
                        error && { borderColor: colors.error },
                    ]}>

                        <UserRound
                            size={20}
                            color={colors.textSecondary}
                        />

                        <TextInput
                            style={styles.input}
                            value={name}
                            onChangeText={handleChangeName}
                            placeholder="Enter your name"
                            placeholderTextColor={colors.textSecondary}
                            autoCapitalize="words"
                            editable={!isSaving}
                        />

                    </View>

                    {error ? (
                        <Text style={styles.error}>
                            {error}
                        </Text>
                    ) : null}

                    {/* Email */}

                    <Text style={styles.label}>
                        Email address
                    </Text>

                    <View style={[
                        styles.inputContainer,
                        styles.disabledInput,
                    ]}>

                        <Mail
                            size={20}
                            color={colors.textSecondary}
                        />

                        <Text style={styles.emailText}>
                            {user?.email}
                        </Text>

                        <LockKeyhole
                            size={16}
                            color={colors.textSecondary}
                        />

                    </View>

                    {/* Save button */}

                    <TouchableOpacity
                        style={[
                            styles.saveButton,
                            isSaving && styles.disabledButton,
                        ]}
                        onPress={handleSave}
                        disabled={isSaving}
                        activeOpacity={0.8}
                    >

                        {isSaving ? (
                            <ActivityIndicator
                                size="small"
                                color={colors.buttonText}
                            />
                        ) : (
                            <Check
                                size={20}
                                color={colors.buttonText}
                            />
                        )}

                        <Text style={styles.saveButtonText}>
                            {isSaving
                                ? 'Saving...'
                                : 'Save changes'}
                        </Text>

                    </TouchableOpacity>

                </View>

            </KeyboardAvoidingView>
        </Modal>
    );
}