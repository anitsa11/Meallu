import Svg, { Circle, Text as SvgText } from 'react-native-svg';

export default function CircularProgress({
    consumed,
    goal,
    colors,
}) {
    const size = 160;
    const strokeWidth = 12;
    const center = size / 2;
    const radius = (size - strokeWidth) / 2;

    const circumference = 2 * Math.PI * radius;

    const percentage = goal > 0
        ? (consumed / goal) * 100
        : 0;

    const progress = Math.min(percentage, 100);

    const strokeDashoffset =
        circumference * (1 - progress / 100);

    const progressColor = consumed > goal
        ? colors.error
        : colors.primary;

    const percentageColor = progress === 0
        ? colors.accent
        : progressColor;

    return (
        <Svg width={size} height={size}>
            <Circle
                cx={center}
                cy={center}
                r={radius}
                stroke={colors.accent}
                strokeWidth={strokeWidth}
                fill="none"
            />

            {progress > 0 && (
                <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke={progressColor}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={`${circumference} ${circumference}`}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    rotation={-90}
                    originX={center}
                    originY={center}
                />
            )}

            <SvgText
                x={center}
                y={48}
                fontSize={12}
                fill={colors.textSecondary}
                textAnchor="middle"
            >
                Consumed
            </SvgText>

            <SvgText
                x={center}
                y={79}
                fontSize={28}
                fontWeight="700"
                fill={colors.text}
                textAnchor="middle"
            >
                {Math.round(consumed)}
            </SvgText>

            <SvgText
                x={center}
                y={97}
                fontSize={12}
                fill={colors.textSecondary}
                textAnchor="middle"
            >
                kcal
            </SvgText>

            <SvgText
                x={center}
                y={117}
                fontSize={14}
                fontWeight="600"
                fill={percentageColor}
                textAnchor="middle"
            >
                {Math.round(percentage)}%
            </SvgText>
        </Svg>
    );
}