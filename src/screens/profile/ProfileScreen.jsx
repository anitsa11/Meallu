
import { useState } from 'react';
import { Text, ScrollView, Alert } from 'react-native';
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

import { useTheme } from '../../theme/ThemeContext';
import { createProfileStyles } from '../../components/profile/profileStyles';

import ProfileHeader from './views/ProfileHeader';
import GuestProfile from './views/GuestProfile';
import UserProfile from './views/UserProfile';
import ProfileMenu from './views/ProfileMenu';


export default function ProfileScreen({ navigation }) {
    const { colors } = useTheme();
    const styles = createProfileStyles(colors);

    const [user, setUser] = useState(null);

    function showPlaceholder(title) {
        Alert.alert(title, 'Coming soon');
    }

    const commonMenuItems = [
        {
            id: 'appearance',
            title: 'Appearance',
            icon: Palette,
            onPress: () => showPlaceholder('Appearance'),
        },
        {
            id: 'about',
            title: 'About Meallu',
            icon: Info,
            onPress: () => showPlaceholder('About Meallu'),
        },
    ];

    const userMenuItems = [
        {
            id: 'personal',
            title: 'Personal information',
            icon: UserRound,
            onPress: () => showPlaceholder('Personal information'),
        },
        {
            id: 'goals',
            title: 'Nutrition goals',
            icon: Target,
            onPress: () => showPlaceholder('Nutrition goals'),
        },
        {
            id: 'favorites',
            title: 'Favorite recipes',
            icon: Heart,
            onPress: () => showPlaceholder('Favorite recipes'),
        },
        {
            id: 'statistics',
            title: 'My statistics',
            icon: ChartNoAxesColumn,
            onPress: () => showPlaceholder('My statistics'),
        },
    ];

    const logoutMenuItems = [
        {
            id: 'logout',
            title: 'Log out',
            icon: LogOut,
            destructive: true,
            onPress: () => setUser(null),
        },
    ];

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
                        onEditProfile={() =>
                            showPlaceholder('Edit profile')
                        }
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
        </SafeAreaView>
    );
}
