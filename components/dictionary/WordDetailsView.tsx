import { useRouter } from 'expo-router';
import { RefreshControl, ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import Colors from '@/constants/Colors';
import type { DictionaryEntry } from '@/types/dictionary';
import { darkSurface, darkText, meaningCardStyle, palette, typography } from '@/constants/theme';
import { FONT } from '@/constants/fonts';
import { useColorScheme } from '@/components/useColorScheme';

import { PartOfSpeechBadge } from './PartOfSpeechBadge';
import { SynonymChips } from './SynonymChips';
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
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const isDark = colorScheme === 'dark';

  const openSynonym = (word: string) => {
    router.push({ pathname: '/word/[word]', params: { word } });
  };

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
                    <View style={{ flexDirection: 'row', gap: 12 }}>
                      <DefinitionNumber n={defIndex + 1} />
                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            fontFamily: FONT.semibold,
                            fontSize: 13,
                            color: colors.textSecondary,
                            marginBottom: 4,
                          }}>
                          Definition
                        </Text>
                        <Text
                          style={{
                            ...typography.definition,
                            fontFamily: FONT.semibold,
                            color: isDark ? darkText.definition : '#1E293B',
                          }}>
                          {def.definition}
                        </Text>
                      </View>
                    </View>
                    {def.example ? (
                      <View style={{ marginTop: 12, marginLeft: 44 }}>
                        <Text
                          style={{
                            fontFamily: FONT.semibold,
                            fontSize: 13,
                            color: colors.textSecondary,
                            marginBottom: 4,
                          }}>
                          Example
                        </Text>
                        <Text
                          style={{
                            ...typography.example,
                            fontStyle: 'italic',
                            color: isDark ? darkText.example : '#64748B',
                          }}>
                          "{def.example}"
                        </Text>
                      </View>
                    ) : null}
                    {def.synonyms && def.synonyms.length > 0 ? (
                      <View style={{ marginTop: 12, marginLeft: 44 }}>
                        <Text
                          style={{
                            fontFamily: FONT.semibold,
                            fontSize: 13,
                            color: colors.textSecondary,
                            marginBottom: 8,
                          }}>
                          Synonyms
                        </Text>
                        <SynonymChips synonyms={def.synonyms} onPressWord={openSynonym} />
                      </View>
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
