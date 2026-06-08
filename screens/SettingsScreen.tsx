import { Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/ui/AppIcon';
import { ScreenTopNav } from '@/components/navigation/ScreenTopNav';
import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import { useTheme } from '@/context/ThemeContext';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { palette, shadows } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { toggleColorScheme } = useTheme();
  const isDark = colorScheme === 'dark';

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      <View className="px-5 pb-4" style={{ paddingTop: insets.top + 16 }}>
        <View style={{ marginBottom: 12 }}>
          <ScreenTopNav variant="onBackground" iconColor={colors.primary} />
        </View>
        <Text style={{ fontFamily: FONT.extrabold, fontSize: 28, color: colors.text }}>
          Settings
        </Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: colors.textSecondary, marginTop: 4 }}>
          Customize your experience
        </Text>
      </View>

      <FadeInView>
        <View style={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 24 }}>
          <View
            style={{
              backgroundColor: colors.card,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: colors.border,
              padding: 20,
              ...shadows.card,
            }}>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-4 flex-1">
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor: palette.primary + '18',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <AppIcon
                    name={isDark ? 'moon-outline' : 'sunny-outline'}
                    size={24}
                    color={palette.primary}
                  />
                </View>
                <View className="flex-1">
                  <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: colors.text }}>
                    Dark Mode
                  </Text>
                  <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: colors.textSecondary, marginTop: 2 }}>
                    {isDark ? 'Dark theme enabled' : 'Light theme enabled'}
                  </Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={() => toggleColorScheme()}
                trackColor={{ false: '#CBD5E1', true: palette.primary }}
                thumbColor="#FFFFFF"
                accessibilityLabel="Toggle dark mode"
              />
            </View>
          </View>

          <View
            style={{
              marginTop: 16,
              backgroundColor: colors.card,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: colors.border,
              padding: 20,
              ...shadows.card,
            }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: colors.text }}>About</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: colors.textSecondary, marginTop: 8, lineHeight: 22 }}>
              Dictionary Explorer by LexiTech Solutions Ltd.{'\n'}
              Search English words with definitions, examples, and pronunciation.
            </Text>
          </View>
        </View>
      </FadeInView>
    </View>
  );
}
