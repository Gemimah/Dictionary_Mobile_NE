import { useRouter } from 'expo-router';
import { RefreshControl, ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import Colors from '@/constants/Colors';
import type { DictionaryEntry } from '@/types/dictionary';
import {
  cardContentPadding,
  darkSurface,
  meaningCardStyle,
  palette,
  typography,
} from '@/constants/theme';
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
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: palette.primary,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{ ...typography.label, color: '#FFFFFF', letterSpacing: 0, textTransform: 'none' }}>
        {n}
      </Text>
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
        <Text style={{ ...typography.body, color: colors.textSecondary, textAlign: 'center' }}>
          No results available.
        </Text>
      </View>
    );
  }

  const entry = entries[0];

  const cardStyle = isDark
    ? meaningCardStyle
    : {
        backgroundColor: colors.card,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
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
              <View style={{ ...cardStyle, padding: cardContentPadding }}>
                <PartOfSpeechBadge partOfSpeech={meaning.partOfSpeech} />

                {(meaning.definitions ?? []).map((def, defIndex) => (
                  <View
                    key={defIndex}
                    style={{
                      marginTop: defIndex > 0 ? 20 : 16,
                      paddingTop: defIndex > 0 ? 20 : 0,
                      borderTopWidth: defIndex > 0 ? 1 : 0,
                      borderTopColor: isDark ? darkSurface.border : colors.border,
                    }}>
                    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                      <DefinitionNumber n={defIndex + 1} />
                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            ...typography.label,
                            color: colors.textSecondary,
                            marginBottom: 6,
                          }}>
                          Definition
                        </Text>
                        <Text
                          style={{
                            ...typography.definition,
                            color: colors.textDefinition,
                            textAlign: 'left',
                          }}>
                          {def.definition}
                        </Text>
                      </View>
                    </View>
                    {def.example ? (
                      <View style={{ marginTop: 14, marginLeft: 42 }}>
                        <Text
                          style={{
                            ...typography.label,
                            color: colors.textSecondary,
                            marginBottom: 6,
                          }}>
                          Example
                        </Text>
                        <Text
                          style={{
                            ...typography.example,
                            color: colors.textExample,
                            textAlign: 'left',
                            opacity: isDark ? 0.9 : 0.85,
                          }}>
                          "{def.example}"
                        </Text>
                      </View>
                    ) : null}
                    {def.synonyms && def.synonyms.length > 0 ? (
                      <View style={{ marginTop: 14, marginLeft: 42 }}>
                        <Text
                          style={{
                            ...typography.label,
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
