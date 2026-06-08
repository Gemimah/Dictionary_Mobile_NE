import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { FONT } from '@/constants/fonts';
import { palette } from '@/constants/theme';

interface SynonymChipsProps {
  synonyms: string[];
  onPressWord: (word: string) => void;
  max?: number;
}

export function SynonymChips({ synonyms, onPressWord, max = 8 }: SynonymChipsProps) {
  const unique = [...new Set(synonyms.map((s) => s.trim().toLowerCase()).filter(Boolean))].slice(
    0,
    max
  );

  if (!unique.length) return null;

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {unique.map((word) => (
        <Pressable
          key={word}
          onPress={() => onPressWord(word)}
          accessibilityRole="button"
          accessibilityLabel={`Look up synonym ${word}`}
          style={({ pressed }) => ({
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 16,
            backgroundColor: pressed ? palette.primary + '22' : palette.primary + '12',
            borderWidth: 1,
            borderColor: pressed ? palette.primary : palette.primary + '33',
          })}>
          <Text
            style={{
              fontFamily: FONT.medium,
              fontSize: 13,
              color: palette.primary,
              textTransform: 'capitalize',
            }}>
            {word}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
