import { useState } from 'react';
import { Text, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
    UserRound,
    Target,
    Heart,
    ChartNoAxesColumn,
    Palette,
    Info,
    LogOut,
} from 'lucide-react-native';

// Context

import { useTheme } from '../../theme/ThemeContext';
import { useAuth } from '../../context/AuthContext';

// Styles

import { createProfileStyles } from '../../components/profile/profileStyles';

// Components

import ProfileHeader from './views/ProfileHeader';
import GuestProfile from './views/GuestProfile';
import UserProfile from './views/UserProfile';
import ProfileMenu from './views/ProfileMenu';
import ThemeModal from '../../theme/ThemeModal';
import NutritionGoalsModal from './goals/NutritionGoalsModal';
import PersonalInformationModal from './personal/PersonalInformationModal';

export default function ProfileScreen({ navigation }) {
    const { colors } = useTheme();
    const { user, loading, logout } = useAuth();

    const styles = createProfileStyles(colors);

    // State

    const [themeModalVisible, setThemeModalVisible] = useState(false);
    const [goalsModalVisible, setGoalsModalVisible] = useState(false);
    const [personalModalVisible, setPersonalModalVisible] = useState(false);

    function showPlaceholder(title) {
        Alert.alert(title, 'Coming soon');
    }

    // Appearance

    function handleOpenAppearance() {
        setThemeModalVisible(true);
    }

    function handleCloseAppearance() {
        setThemeModalVisible(false);
    }

    // Nutrition goals

    function handleOpenGoals() {
        setGoalsModalVisible(true);
    }

    function handleCloseGoals() {
        setGoalsModalVisible(false);
    }

    // Personal information

    function handleOpenPersonalInformation() {
        setPersonalModalVisible(true);
    }

    function handleClosePersonalInformation() {
        setPersonalModalVisible(false);
    }

    // Favorite recipes

    function handleOpenFavorites() {
        navigation.getParent()?.navigate('Recipes', {
            screen: 'FavoriteRecipes',
            params: {
                addToDiary: false,
                selectedDate: null,
                mealType: null,
            },
            initial: false,
        });
    }

    // Statistics

    function handleOpenStatistics() {
        navigation.navigate('Statistics');
    }

    // Logout

    function handleLogout() {
        Alert.alert(
            'Log out',
            'Are you sure you want to log out?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Log out',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await logout();
                        } catch (error) {
                            Alert.alert(
                                'Logout failed',
                                'Please try again.'
                            );
                        }
                    },
                },
            ]
        );
    }

    // Common menu

    const commonMenuItems = [
        {
            id: 'appearance',
            title: 'Appearance',
            icon: Palette,
            onPress: handleOpenAppearance,
        },
        {
            id: 'about',
            title: 'About Meallu',
            icon: Info,
            onPress: () => showPlaceholder('About Meallu'),
        },
    ];

    // User menu

    const userMenuItems = [
        {
            id: 'personal',
            title: 'Personal information',
            icon: UserRound,
            onPress: handleOpenPersonalInformation,
        },
        {
            id: 'goals',
            title: 'Nutrition goals',
            icon: Target,
            onPress: handleOpenGoals,
        },
        {
            id: 'favorites',
            title: 'Favorite recipes',
            icon: Heart,
            onPress: handleOpenFavorites,
        },
        {
            id: 'statistics',
            title: 'My statistics',
            icon: ChartNoAxesColumn,
            onPress: handleOpenStatistics,
        },
    ];

    // Logout menu

    const logoutMenuItems = [
        {
            id: 'logout',
            title: 'Log out',
            icon: LogOut,
            destructive: true,
            onPress: handleLogout,
        },
    ];

    // Loading authentication

    if (loading) {
        return (
            <SafeAreaView
                style={[
                    styles.container,
                    {
                        justifyContent: 'center',
                        alignItems: 'center',
                    },
                ]}
            >
                <ActivityIndicator
                    size="large"
                    color={colors.primary}
                />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView
            style={styles.container}
            edges={['top', 'left', 'right']}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <ProfileHeader styles={styles} />

                {user ? (
                    <UserProfile
                        user={user}
                        colors={colors}
                        styles={styles}
                        onEditProfile={handleOpenPersonalInformation}
                    />
                ) : (
                    <GuestProfile
                        colors={colors}
                        styles={styles}
                        onLogin={() => navigation.navigate('Login')}
                        onRegister={() => navigation.navigate('Register')}
                    />
                )}

                {user && (
                    <ProfileMenu
                        items={userMenuItems}
                        colors={colors}
                        styles={styles}
                    />
                )}

                <ProfileMenu
                    items={commonMenuItems}
                    colors={colors}
                    styles={styles}
                />

                {user && (
                    <ProfileMenu
                        items={logoutMenuItems}
                        colors={colors}
                        styles={styles}
                    />
                )}

                <Text style={styles.versionText}>
                    Meallu · Version 1.0.0
                </Text>

            </ScrollView>

            {/* Theme modal */}

            <ThemeModal
                visible={themeModalVisible}
                onClose={handleCloseAppearance}
            />

            {/* Nutrition goals modal */}

            {user && (
                <NutritionGoalsModal
                    visible={goalsModalVisible}
                    onClose={handleCloseGoals}
                />
            )}

            {/* Personal information modal */}

            {user && (
                <PersonalInformationModal
                    visible={personalModalVisible}
                    onClose={handleClosePersonalInformation}
                />
            )}

        </SafeAreaView>
    );
}