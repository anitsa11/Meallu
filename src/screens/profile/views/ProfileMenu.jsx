
import { View } from 'react-native';

import ProfileMenuItem from './ProfileMenuItem';

export default function ProfileMenu({
    items,
    colors,
    styles,
}) {
    return (
        <View style={styles.menuCard}>
            {items.map((item, index) => (
                <View key={item.id}>
                    {index > 0 && (
                        <View style={styles.menuSeparator} />
                    )}

                    <ProfileMenuItem
                        title={item.title}
                        icon={item.icon}
                        onPress={item.onPress}
                        destructive={item.destructive}
                        colors={colors}
                        styles={styles}
                    />
                </View>
            ))}
        </View>
    );
}
