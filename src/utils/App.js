import { StatusBar } from 'expo-status-bar';

import { View, ActivityIndicator } from 'react-native';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';

// Context

import { ThemeProvider, useTheme } from '../theme/ThemeContext';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { CalendarProvider } from '../context/CalendarContext';
import { DiaryProvider } from '../screens/diary/DiaryContext';
import { RecipesProvider } from '../context/RecipesContext';

// Navigation

import TabNavigator from '../navigation/TabNavigator';

// Components

import BiometricLockScreen from '../screens/auth/biometric/BiometricLockScreen';

// Status bar

function ThemedStatusBar() {
    const { theme } = useTheme();

    return (
        <StatusBar
            style={theme === 'dark' ? 'light' : 'dark'}
        />
    );
}

// Application content

function AppContent() {

    const { colors } = useTheme();

    const {
        user,
        loading,
        isLocked,
        isAuthenticating,
        requiresPasswordLogin,
        unlockWithBiometrics,
        usePasswordLogin
    } = useAuth();

    // Loading authentication

    if (loading) {
        return (
            <View
                style={{
                    flex: 1,
                    backgroundColor: colors.background,
                    justifyContent: 'center',
                    alignItems: 'center'
                }}
            >
                <ActivityIndicator
                    size="large"
                    color={colors.primary}
                />
            </View>
        );
    }

    // Biometric lock

    if (user && isLocked) {
        return (
            <BiometricLockScreen
                user={user}
                isAuthenticating={isAuthenticating}
                onUnlock={unlockWithBiometrics}
                onUsePassword={usePasswordLogin}
            />
        );
    }

    // Application providers

    return (
        <CalendarProvider>

            <DiaryProvider>

                <RecipesProvider>

                    <NavigationContainer>
                        <TabNavigator
                            requiresPasswordLogin={requiresPasswordLogin}
                        />
                    </NavigationContainer>

                </RecipesProvider>

            </DiaryProvider>

        </CalendarProvider>
    );
}

// Application

export default function App() {
    return (
        <SafeAreaProvider>

            <AuthProvider>

                <ThemeProvider>

                    <AppContent />

                    <ThemedStatusBar />

                </ThemeProvider>

            </AuthProvider>

        </SafeAreaProvider>
    );
}