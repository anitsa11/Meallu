import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarDays } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';

export default function DiaryScreen() {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colors.background }
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.logo, { color: colors.primary }]}>
          Meallu
        </Text>

        <CalendarDays size={26} color={colors.primary} />
      </View>

      <Text style={[styles.title, { color: colors.text }]}>
        My food journal
      </Text>

      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Your daily meals in one place.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 30,
  },
  logo: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 15,
    marginTop: 8,
  },
});