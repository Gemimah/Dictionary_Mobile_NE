import { View } from 'react-native';

import { DashboardCard } from '@/components/home/DashboardCard';
import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import { useAppStats } from '@/context/AppStatsContext';
import { useSearchHistory } from '@/context/SearchHistoryContext';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { useColorScheme } from '@/components/useColorScheme';

export function HomeDashboard() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { totalSearches } = useAppStats();
  const { history } = useSearchHistory();

  return (
    <View style={{ marginTop: 20 }}>
      <FadeInView delay={80}>
        <Text
          style={{
            fontFamily: FONT.bold,
            fontSize: 17,
            color: colors.text,
            marginBottom: 12,
          }}>
          Your Activity
        </Text>
      </FadeInView>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <DashboardCard icon="search-outline" label="Searches" value={totalSearches} delay={120} />
        <DashboardCard icon="book-outline" label="History" value={history.length} delay={180} />
      </View>
    </View>
  );
}
