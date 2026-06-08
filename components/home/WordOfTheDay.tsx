import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppIcon } from '@/components/ui/AppIcon';
import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { palette, shadows } from '@/constants/theme';
import { getWordOfTheDay } from '@/constants/wordOfTheDay';
import { useColorScheme } from '@/components/useColorScheme';

export function WordOfTheDay() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const entry = getWordOfTheDay();

  const openWord = () => {
    router.push({ pathname: '/word/[word]', params: { word: entry.word } });
  };

  return (
    <FadeInView delay={120} style={{ marginBottom: 14 }}>
      <Pressable
        onPress={openWord}
        accessibilityRole="button"
        accessibilityLabel={`Word of the day: ${entry.word}. Tap to explore.`}
        style={({ pressed }) => ({
          borderRadius: 16,
          padding: 16,
          backgroundColor: colors.card,
          borderWidth: 1,
          borderColor: pressed ? palette.primary : colors.border,
          opacity: pressed ? 0.92 : 1,
          ...shadows.card,
        })}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                backgroundColor: palette.accent + '22',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <AppIcon name="star" size={16} color={palette.accent} />
            </View>
            <Text style={{ fontFamily: FONT.bold, fontSize: 14, color: palette.secondary }}>
              Word of the Day
            </Text>
          </View>
          <AppIcon name="chevron-forward" size={14} color={colors.textSecondary} />
        </View>

        <Text
          style={{
            fontFamily: FONT.extrabold,
            fontSize: 26,
            color: colors.text,
            marginTop: 12,
            textTransform: 'capitalize',
          }}>
          {entry.word}
        </Text>

        <Text
          style={{
            fontFamily: FONT.regular,
            fontSize: 14,
            color: colors.textSecondary,
            marginTop: 6,
            lineHeight: 20,
          }}>
          {entry.hint}
        </Text>

        <Text
          style={{
            fontFamily: FONT.semibold,
            fontSize: 13,
            color: palette.primary,
            marginTop: 12,
          }}>
          Tap to explore →
        </Text>
      </Pressable>
    </FadeInView>
  );
}
