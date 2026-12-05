import { View, Text, ScrollView } from 'react-native';

import Svg, {
    Rect,
    Line,
    Text as SvgText,
} from 'react-native-svg';

export default function CaloriesChart({
    dailyCalories,
    dailyGoal,
    period,
    colors,
    styles,
}) {

    // Chart dimensions

    const isMonthly = period === 'monthly';

    const chartHeight = 220;
    const plotHeight = 170;

    const paddingLeft = 42;
    const paddingTop = 16;
    const paddingRight = 12;

    const columnWidth = isMonthly ? 30 : 32;
    const barWidth = isMonthly ? 16 : 20;

    const chartWidth =
        paddingLeft +
        dailyCalories.length * columnWidth +
        paddingRight;

    // Chart scale

    const highestCalories = Math.max(
        dailyGoal,
        ...dailyCalories.map(day => day.calories),
        1000
    );

    const maxCalories =
        Math.ceil(highestCalories / 500) * 500;

    const gridValues = Array.from(
        { length: 5 },
        (_, index) => maxCalories * index / 4
    );

    function getY(calories) {
        return paddingTop + plotHeight -
            (calories / maxCalories) * plotHeight;
    }

    const goalY = getY(dailyGoal);

    return (
        <View style={styles.sectionCard}>

            {/* Header */}

            <View>
                <Text style={styles.sectionTitle}>
                    Calorie intake
                </Text>

                <Text style={styles.sectionSubtitle}>
                    Daily calories and your goal
                </Text>
            </View>

            {/* Chart */}

            <View style={styles.chartContainer}>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.chartScroll}
                >
                    <Svg
                        width={chartWidth}
                        height={chartHeight}
                    >

                        {/* Grid lines */}

                        {gridValues.map(value => (
                            <Svg
                                key={value}
                                width={chartWidth}
                                height={chartHeight}
                            >
                                <Line
                                    x1={paddingLeft}
                                    y1={getY(value)}
                                    x2={chartWidth - paddingRight}
                                    y2={getY(value)}
                                    stroke={colors.border}
                                    strokeWidth={1}
                                />

                                <SvgText
                                    x={paddingLeft - 8}
                                    y={getY(value) + 4}
                                    fontSize={10}
                                    fill={colors.textSecondary}
                                    textAnchor="end"
                                >
                                    {Math.round(value)}
                                </SvgText>
                            </Svg>
                        ))}

                        {/* Daily calories */}

                        {dailyCalories.map((day, index) => {

                            const x =
                                paddingLeft +
                                index * columnWidth +
                                (columnWidth - barWidth) / 2;

                            const barHeight = Math.max(
                                (day.calories / maxCalories) *
                                plotHeight,
                                2
                            );

                            const y =
                                paddingTop +
                                plotHeight -
                                barHeight;

                            return (
                                <Svg
                                    key={day.date}
                                    width={chartWidth}
                                    height={chartHeight}
                                >
                                    {day.hasEntries && (
                                        <Rect
                                            x={x}
                                            y={y}
                                            width={barWidth}
                                            height={barHeight}
                                            rx={5}
                                            fill={colors.primary}
                                        />
                                    )}

                                    <SvgText
                                        x={x + barWidth / 2}
                                        y={paddingTop + plotHeight + 20}
                                        fontSize={10}
                                        fill={colors.textSecondary}
                                        textAnchor="middle"
                                    >
                                        {isMonthly
                                            ? day.day
                                            : day.label}
                                    </SvgText>
                                </Svg>
                            );
                        })}

                        {/* Daily goal */}

                        <Line
                            x1={paddingLeft}
                            y1={goalY}
                            x2={chartWidth - paddingRight}
                            y2={goalY}
                            stroke={colors.warning}
                            strokeWidth={1.5}
                            strokeDasharray="5 4"
                        />

                    </Svg>
                </ScrollView>

                {/* Legend */}

                <View style={styles.chartLegend}>

                    <View style={styles.legendItem}>
                        <View
                            style={[
                                styles.legendDot,
                                {
                                    backgroundColor: colors.primary,
                                },
                            ]}
                        />

                        <Text style={styles.legendText}>
                            Calories
                        </Text>
                    </View>

                    <View style={styles.legendItem}>
                        <View
                            style={[
                                styles.legendDot,
                                {
                                    backgroundColor: colors.warning,
                                },
                            ]}
                        />

                        <Text style={styles.legendText}>
                            Daily goal: {dailyGoal} kcal
                        </Text>
                    </View>

                </View>

            </View>

        </View>
    );
}