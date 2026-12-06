import { View } from 'react-native';

// Context

import { useTheme } from '../../../theme/ThemeContext';

// Styles

import { createGuestHomeStyles } from './guestHomeStyles';

// Components

import GuestGreeting from './GuestGreeting';
import GuestWelcomeCard from './GuestWelcomeCard';
import GuestMenu from './GuestMenu';

export default function GuestHome({ navigation }) {

    const { colors } = useTheme();

    const styles = createGuestHomeStyles(colors);

    // Login

    function handleLogin() {
        navigation.navigate('Profile', {
            screen: 'Login',
        });
    }

    // Register

    function handleRegister() {
        navigation.navigate('Profile', {
            screen: 'Register',
        });
    }

    // Food diary

    function handleOpenDiary() {
        navigation.navigate('Diary');
    }

    // Statistics

    function handleOpenStatistics() {
        navigation.navigate('Statistics');
    }

    return (
        <View>

            <GuestGreeting
                styles={styles}
            />

            <GuestWelcomeCard
                colors={colors}
                styles={styles}
                onLogin={handleLogin}
                onRegister={handleRegister}
            />

            <GuestMenu
                colors={colors}
                styles={styles}
                onDiaryPress={handleOpenDiary}
                onStatisticsPress={handleOpenStatistics}
            />

        </View>
    );
}