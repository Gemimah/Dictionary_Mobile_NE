import { View } from 'react-native';

import { AppIcon, type AppIconName } from '@/components/ui/AppIcon';
import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { palette, shadows } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

interface DashboardCardProps {
  icon: AppIconName;
  label: string;
  value: number;
  delay?: number;
}

export function DashboardCard({ icon, label, value, delay = 0 }: DashboardCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <FadeInView delay={delay} style={{ width: '47%' }}>
      <View
        style={{
          width: '100%',
          height: 105,
          borderRadius: 20,
          padding: 14,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          backgroundColor: colors.card,
          borderWidth: 1,
          borderColor: colors.border,
          ...shadows.card,
        }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: palette.primary + '18',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <AppIcon name={icon} size={20} color={palette.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: FONT.bold, fontSize: 24, color: colors.text, lineHeight: 28 }}>
            {value}
          </Text>
          <Text
            style={{
              fontFamily: FONT.regular,
              fontSize: 14,
              color: colors.textSecondary,
              marginTop: 2,
            }}
            numberOfLines={1}>
            {label}
          </Text>
        </View>
      </View>
    </FadeInView>
  );
}
