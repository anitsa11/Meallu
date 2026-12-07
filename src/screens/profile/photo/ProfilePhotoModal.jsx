import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';

import {
    Camera,
    ImagePlus,
    Trash2,
    X,
    UserRound
} from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';

// Styles

import { createProfilePhotoStyles } from './profilePhotoStyles';

export default function ProfilePhotoModal({
    visible,
    onClose,
    photoUri,
    isLoading,
    onTakePhoto,
    onChoosePhoto,
    onRemovePhoto
}) {

    const { colors } = useTheme();
    const styles = createProfilePhotoStyles(colors);

    // Close modal

    function handleClose() {
        if (!isLoading) {
            onClose();
        }
    }

    // Take photo

    async function handleTakePhoto() {
        const success = await onTakePhoto();

        if (success) {
            onClose();
        }
    }

    // Choose photo

    async function handleChoosePhoto() {
        const success = await onChoosePhoto();

        if (success) {
            onClose();
        }
    }

    // Remove photo

    async function handleRemovePhoto() {
        const success = await onRemovePhoto();

        if (success) {
            onClose();
        }
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={handleClose}
        >
            <View style={styles.overlay}>

                <View style={styles.container}>

                    {/* Header */}

                    <View style={styles.header}>

                        <View style={styles.headerIcon}>
                            <UserRound
                                size={24}
                                color={colors.primary}
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={handleClose}
                            disabled={isLoading}
                        >
                            <X
                                size={22}
                                color={colors.textSecondary}
                            />
                        </TouchableOpacity>

                    </View>

                    <Text style={styles.title}>
                        Profile photo
                    </Text>

                    <Text style={styles.description}>
                        Personalize your Meallu profile.
                    </Text>

                    {/* Photo options */}

                    <View style={styles.options}>

                        <TouchableOpacity
                            style={styles.option}
                            onPress={handleTakePhoto}
                            disabled={isLoading}
                        >
                            <View style={styles.optionIcon}>
                                <Camera
                                    size={22}
                                    color={colors.primary}
                                />
                            </View>

                            <Text style={styles.optionText}>
                                Take a photo
                            </Text>

                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.option}
                            onPress={handleChoosePhoto}
                            disabled={isLoading}
                        >
                            <View style={styles.optionIcon}>
                                <ImagePlus
                                    size={22}
                                    color={colors.primary}
                                />
                            </View>

                            <Text style={styles.optionText}>
                                Choose from gallery
                            </Text>

                        </TouchableOpacity>

                        {photoUri && (
                            <TouchableOpacity
                                style={styles.option}
                                onPress={handleRemovePhoto}
                                disabled={isLoading}
                            >
                                <View style={styles.removeIcon}>
                                    <Trash2
                                        size={22}
                                        color={colors.error}
                                    />
                                </View>

                                <Text style={styles.removeText}>
                                    Remove photo
                                </Text>

                            </TouchableOpacity>
                        )}

                    </View>

                    {/* Loading */}

                    {isLoading && (
                        <ActivityIndicator
                            style={styles.loader}
                            size="small"
                            color={colors.primary}
                        />
                    )}

                    {/* Cancel button */}

                    <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={handleClose}
                        disabled={isLoading}
                    >
                        <Text style={styles.cancelText}>
                            Cancel
                        </Text>
                    </TouchableOpacity>

                </View>

            </View>

        </Modal>
    );
}