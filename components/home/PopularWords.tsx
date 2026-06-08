import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import { POPULAR_WORDS } from '@/constants/popularWords';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { palette } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

export function PopularWords() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const openWord = (word: string) => {
    router.push({ pathname: '/word/[word]', params: { word } });
  };

  return (
    <View style={{ marginTop: 24 }}>
      <FadeInView delay={280}>
        <Text
          style={{
            fontFamily: FONT.bold,
            fontSize: 17,
            color: colors.text,
            marginBottom: 12,
          }}>
          Popular Words
        </Text>
      </FadeInView>

      <FadeInView delay={320}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {POPULAR_WORDS.map((word) => (
            <Pressable
              key={word}
              onPress={() => openWord(word)}
              accessibilityRole="button"
              accessibilityLabel={`Search for ${word}`}
              style={({ pressed }) => ({
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 20,
                backgroundColor: pressed ? palette.primary + '22' : colors.card,
                borderWidth: 1,
                borderColor: pressed ? palette.primary : colors.border,
                opacity: pressed ? 0.9 : 1,
              })}>
              <Text
                style={{
                  fontFamily: FONT.semibold,
                  fontSize: 14,
                  color: palette.primary,
                  textTransform: 'capitalize',
                }}>
                {word}
              </Text>
            </Pressable>
          ))}
        </View>
      </FadeInView>
    </View>
  );
}
