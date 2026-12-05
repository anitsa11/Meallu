import { View, Text } from 'react-native';

import {
    Flame,
    ChartNoAxesColumn,
    Utensils,
    CalendarDays,
} from 'lucide-react-native';

export default function StatisticsSummary({
    averageCalories,
    totalCalories,
    mealsLogged,
    activeDays,
    totalDays,
    colors,
    styles,
}) {

    const statistics = [
        {
            id: 'average',
            title: 'Average calories',
            value: activeDays > 0 ? averageCalories : '—',
            unit: 'kcal / logged day',
            icon: Flame,
        },
        {
            id: 'total',
            title: 'Total calories',
            value: totalCalories,
            unit: 'kcal',
            icon: ChartNoAxesColumn,
        },
        {
            id: 'meals',
            title: 'Meals logged',
            value: mealsLogged,
            unit: 'meals',
            icon: Utensils,
        },
        {
            id: 'days',
            title: 'Active days',
            value: `${activeDays}/${totalDays}`,
            unit: 'days',
            icon: CalendarDays,
        },
    ];

    function renderCard(item) {
        const Icon = item.icon;

        return (
            <View
                key={item.id}
                style={styles.summaryCard}
            >
                <View style={styles.summaryIcon}>
                    <Icon
                        size={21}
                        color={colors.primary}
                    />
                </View>

                <Text style={styles.summaryLabel}>
                    {item.title}
                </Text>

                <Text style={styles.summaryValue}>
                    {typeof item.value === 'number'
                        ? item.value.toLocaleString('en-GB')
                        : item.value}
                </Text>

                <Text style={styles.summaryUnit}>
                    {item.unit}
                </Text>

            </View>
        );
    }

    return (
        <View style={styles.summaryGrid}>

            <View style={styles.summaryRow}>
                {statistics.slice(0, 2).map(renderCard)}
            </View>

            <View style={styles.summaryRow}>
                {statistics.slice(2, 4).map(renderCard)}
            </View>

        </View>
    );
}