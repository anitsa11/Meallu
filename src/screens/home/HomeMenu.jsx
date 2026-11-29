import { View } from 'react-native';
import { NotebookPen, ChartNoAxesColumn } from 'lucide-react-native';

import { useTheme } from '../../theme/ThemeContext';
import MenuCard from '../../components/menu/MenuCard';
import { createMenuStyles } from '../../components/menu/menuStyles';

export default function HomeMenu({
    onDiaryPress,
    onStatisticsPress,
}) {
    const { colors } = useTheme();
    const styles = createMenuStyles(colors);

    return (
        <View style={styles.container}>

            <MenuCard
                title="Food diary"
                subtitle="Your daily records"
                icon={NotebookPen}
                onPress={onDiaryPress}
            />

            <MenuCard
                title="Statistics"
                subtitle="Weekly & monthly"
                icon={ChartNoAxesColumn}
                onPress={onStatisticsPress}
            />

        </View>
    );
}