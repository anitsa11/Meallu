import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    Switch,
    ActivityIndicator
} from 'react-native';

import {
    ShieldCheck,
    Fingerprint,
    ScanFace,
    X
} from 'lucide-react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';

// Styles

import { createSecurityStyles } from './securityStyles';

export default function SecurityModal({
    visible,
    onClose,
    availability,
    enabled,
    isLoading,
    isSaving,
    onToggle
}) {

    const { colors } = useTheme();
    const styles = createSecurityStyles(colors);

    // Close modal

    function handleClose() {
        if (!isSaving) {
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
                            <ShieldCheck
                                size={24}
                                color={colors.primary}
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={handleClose}
                            disabled={isSaving}
                        >
                            <X
                                size={22}
                                color={colors.textSecondary}
                            />
                        </TouchableOpacity>

                    </View>

                    <Text style={styles.title}>
                        Security
                    </Text>

                    <Text style={styles.description}>
                        Protect access to your Meallu account.
                    </Text>

                    {/* Biometric settings */}

                    {isLoading ? (

                        <ActivityIndicator
                            style={styles.loader}
                            size="large"
                            color={colors.primary}
                        />

                    ) : (

                        <>

                            <View style={styles.setting}>

                                <View style={styles.settingIcon}>
                                    <Fingerprint
                                        size={24}
                                        color={colors.primary}
                                    />
                                </View>

                                <View style={styles.settingContent}>

                                    <Text style={styles.settingTitle}>
                                        Biometric unlock
                                    </Text>

                                    <Text style={styles.settingDescription}>
                                        Unlock your saved session securely.
                                    </Text>

                                </View>

                                <Switch
                                    value={enabled}
                                    onValueChange={onToggle}
                                    disabled={
                                        isSaving ||
                                        (!availability.available && !enabled)
                                    }
                                    trackColor={{
                                        false: colors.border,
                                        true: colors.primary
                                    }}
                                    thumbColor="#FFFFFF"
                                />

                            </View>

                            {/* Supported methods */}

                            {availability.available ? (

                                <View style={styles.methods}>

                                    <Text style={styles.methodsTitle}>
                                        Supported methods
                                    </Text>

                                    {availability.fingerprint && (
                                        <View style={styles.method}>

                                            <Fingerprint
                                                size={20}
                                                color={colors.primary}
                                            />

                                            <Text style={styles.methodText}>
                                                Fingerprint
                                            </Text>

                                        </View>
                                    )}

                                    {availability.facialRecognition && (
                                        <View style={styles.method}>

                                            <ScanFace
                                                size={20}
                                                color={colors.primary}
                                            />

                                            <Text style={styles.methodText}>
                                                Facial recognition
                                            </Text>

                                        </View>
                                    )}

                                </View>

                            ) : (

                                <Text style={styles.unavailableText}>
                                    Biometric authentication is unavailable.
                                    Check your device security settings.
                                </Text>

                            )}

                            {/* Information */}

                            <View style={styles.infoBox}>

                                <ShieldCheck
                                    size={20}
                                    color={colors.primary}
                                />

                                <Text style={styles.infoText}>
                                    Your biometric data is managed by your
                                    device and is never stored by Meallu.
                                </Text>

                            </View>

                        </>

                    )}

                    {isSaving && (
                        <ActivityIndicator
                            style={styles.loader}
                            size="small"
                            color={colors.primary}
                        />
                    )}

                    {/* Done button */}

                    <TouchableOpacity
                        style={styles.doneButton}
                        onPress={handleClose}
                        disabled={isSaving}
                    >
                        <Text style={styles.doneText}>
                            Done
                        </Text>
                    </TouchableOpacity>

                </View>

            </View>

        </Modal>
    );
}