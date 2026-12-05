import { View, Text, TouchableOpacity } from 'react-native';

import {
    ChevronLeft,
    ChevronRight,
} from 'lucide-react-native';

const PERIODS = [
    { id: 'weekly', title: 'Weekly' },
    { id: 'monthly', title: 'Monthly' },
];

export default function StatisticsPeriod({
    period,
    periodLabel,
    onPeriodChange,
    onPrevious,
    onNext,
    colors,
    styles,
}) {
    return (
        <View style={styles.periodSection}>

            {/* Period selection */}

            <View style={styles.periodTabs}>

                {PERIODS.map(item => {
                    const isActive = period === item.id;

                    return (
                        <TouchableOpacity
                            key={item.id}
                            style={[
                                styles.periodButton,
                                isActive && styles.activePeriodButton,
                            ]}
                            onPress={() => onPeriodChange(item.id)}
                            activeOpacity={0.8}
                            accessibilityRole="button"
                            accessibilityState={{
                                selected: isActive,
                            }}
                        >
                            <Text
                                style={[
                                    styles.periodButtonText,
                                    isActive && styles.activePeriodButtonText,
                                ]}
                            >
                                {item.title}
                            </Text>
                        </TouchableOpacity>
                    );
                })}

            </View>

            {/* Period navigation */}

            <View style={styles.periodNavigation}>

                <TouchableOpacity
                    style={styles.navigationButton}
                    onPress={onPrevious}
                    activeOpacity={0.8}
                    accessibilityLabel="Previous period"
                    accessibilityRole="button"
                >
                    <ChevronLeft
                        size={22}
                        color={colors.primary}
                    />
                </TouchableOpacity>

                <Text style={styles.periodLabel}>
                    {periodLabel}
                </Text>

                <TouchableOpacity
                    style={styles.navigationButton}
                    onPress={onNext}
                    activeOpacity={0.8}
                    accessibilityLabel="Next period"
                    accessibilityRole="button"
                >
                    <ChevronRight
                        size={22}
                        color={colors.primary}
                    />
                </TouchableOpacity>

            </View>

        </View>
    );
}