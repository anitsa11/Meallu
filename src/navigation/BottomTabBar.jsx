
import { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Keyboard
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
    House,
    CalendarDays,
    NotebookPen,
    BookOpen,
    UserRound
} from 'lucide-react-native';

import { useTheme } from '../theme/ThemeContext';
import { createNavigationStyles } from './navigationStyles';

const icons = {
    Home: House,
    Calendar: CalendarDays,
    Diary: NotebookPen,
    Recipes: BookOpen,
    Profile: UserRound,
};

export default function BottomTabBar({ state, navigation }) {
    const { colors } = useTheme();
    const styles = createNavigationStyles(colors);
    const insets = useSafeAreaInsets();

    const [keyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        const showSubscription = Keyboard.addListener(
            'keyboardDidShow',
            () => setKeyboardVisible(true)
        );

        const hideSubscription = Keyboard.addListener(
            'keyboardDidHide',
            () => setKeyboardVisible(false)
        );

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);

    if (keyboardVisible) {
        return null;
    }

    return (
        <View style={[
            styles.wrapper,
            { paddingBottom: Math.max(insets.bottom, 12) }
        ]}>
            <View style={styles.container}>
                {state.routes.map((route, index) => {
                    const isFocused = state.index === index;
                    const Icon = icons[route.name];

                    function handlePress() {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name, route.params);
                        }
                    }

                    return (
                        <TouchableOpacity
                            key={route.key}
                            style={styles.tab}
                            onPress={handlePress}
                            activeOpacity={0.7}
                            accessibilityRole="button"
                            accessibilityLabel={route.name}
                            accessibilityState={{ selected: isFocused }}
                        >
                            <View style={[
                                styles.iconContainer,
                                isFocused && styles.activeIconContainer
                            ]}>
                                <Icon
                                    size={23}
                                    color={
                                        isFocused
                                            ? colors.buttonText
                                            : colors.textSecondary
                                    }
                                />
                            </View>

                            <Text style={[
                                styles.label,
                                isFocused && styles.activeLabel
                            ]}>
                                {route.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}
