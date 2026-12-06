import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import {
    NotebookPen,
    ChartNoAxesColumn,
    LockKeyhole,
} from 'lucide-react-native';

export default function GuestMenu({
    colors,
    styles,
    onDiaryPress,
    onStatisticsPress,
}) {

    const menuItems = [
        {
            id: 'diary',
            title: 'Food diary',
            subtitle: 'Track your meals',
            icon: NotebookPen,
            onPress: onDiaryPress,
        },
        {
            id: 'statistics',
            title: 'My statistics',
            subtitle: 'Track your progress',
            icon: ChartNoAxesColumn,
            onPress: onStatisticsPress,
        },
    ];

    return (
        <View style={styles.menuContainer}>

            <Text style={styles.menuTitle}>
                Explore Meallu
            </Text>

            <View style={styles.menuRow}>

                {menuItems.map(item => {

                    const Icon = item.icon;

                    return (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.menuCard}
                            onPress={item.onPress}
                            activeOpacity={0.8}
                        >

                            <View style={styles.menuCardHeader}>

                                <View style={styles.menuIcon}>
                                    <Icon
                                        size={24}
                                        color={colors.primary}
                                    />
                                </View>

                                <LockKeyhole
                                    size={15}
                                    color={colors.textSecondary}
                                />

                            </View>

                            <Text style={styles.menuCardTitle}>
                                {item.title}
                            </Text>

                            <Text style={styles.menuCardSubtitle}>
                                {item.subtitle}
                            </Text>

                        </TouchableOpacity>
                    );
                })}

            </View>

        </View>
    );
}