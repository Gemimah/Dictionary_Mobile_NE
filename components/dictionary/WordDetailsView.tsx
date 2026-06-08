import { RefreshControl, ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import type { DictionaryEntry } from '@/types/dictionary';
import { darkSurface, darkText, meaningCardStyle, palette, typography } from '@/constants/theme';
import { FONT } from '@/constants/fonts';
import { useColorScheme } from '@/components/useColorScheme';

import { PartOfSpeechBadge } from './PartOfSpeechBadge';
import { WordHeader } from './WordHeader';

interface WordDetailsViewProps {
  entries: DictionaryEntry[];
  onRefresh?: () => void;
  refreshing?: boolean;
}

function DefinitionNumber({ n }: { n: number }) {
  return (
    <View
      style={{
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: palette.primary,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: '#FFFFFF' }}>{n}</Text>
    </View>
  );
}

export function WordDetailsView({ entries, onRefresh, refreshing = false }: WordDetailsViewProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const isDark = colorScheme === 'dark';

  if (!entries.length) {
    return (
      <View className="flex-1 items-center justify-center p-8">
        <Text className="text-base text-muted dark:text-muted-dark text-center">
          No results available.
        </Text>
      </View>
    );
  }

  const entry = entries[0];

  const cardStyle = isDark
    ? meaningCardStyle
    : {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
      };

  return (
    <View className="flex-1 bg-background dark:bg-background-dark">
      <WordHeader entry={entry} />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={palette.primary} />
          ) : undefined
        }>
        <View className="px-5 py-5 pb-12 gap-4">
          {(entry.meanings ?? []).map((meaning, meaningIndex) => (
            <FadeInView key={`${meaning.partOfSpeech}-${meaningIndex}`} delay={meaningIndex * 80}>
              <View style={{ ...cardStyle, padding: 20 }}>
                <PartOfSpeechBadge partOfSpeech={meaning.partOfSpeech} />

                {(meaning.definitions ?? []).map((def, defIndex) => (
                  <View
                    key={defIndex}
                    style={{
                      marginTop: defIndex > 0 ? 20 : 16,
                      paddingTop: defIndex > 0 ? 20 : 0,
                      borderTopWidth: defIndex > 0 ? 1 : 0,
                      borderTopColor: isDark ? darkSurface.border : '#E2E8F0',
                    }}>
                    <View className="flex-row gap-3">
                      <DefinitionNumber n={defIndex + 1} />
                      <Text
                        className="flex-1"
                        style={{
                          ...typography.definition,
                          color: isDark ? darkText.definition : '#1E293B',
                        }}>
                        {def.definition}
                      </Text>
                    </View>
                    {def.example ? (
                      <Text
                        className="italic mt-3 ml-11"
                        style={{
                          ...typography.example,
                          color: isDark ? darkText.example : '#64748B',
                        }}>
                        "{def.example}"
                      </Text>
                    ) : null}
                  </View>
                ))}
              </View>
            </FadeInView>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
