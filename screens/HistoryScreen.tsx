import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenTopNav } from '@/components/navigation/ScreenTopNav';
import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import { useSearchHistory } from '@/context/SearchHistoryContext';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { palette, shadows } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

export default function HistoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { history, loading, clearHistory } = useSearchHistory();

  const openWord = (word: string) => {
    router.push({ pathname: '/word/[word]', params: { word } });
  };

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      <View className="px-5 pb-4" style={{ paddingTop: insets.top + 16 }}>
        <View style={{ marginBottom: 12 }}>
          <ScreenTopNav variant="onBackground" iconColor={colors.primary} />
        </View>
        <Text style={{ fontFamily: FONT.extrabold, fontSize: 28, color: colors.text }}>
          Search History
        </Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 15, color: colors.textSecondary, marginTop: 4 }}>
          Tap a word to view it again
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={palette.primary} style={{ marginTop: 40 }} />
      ) : history.length === 0 ? (
        <FadeInView>
          <View className="flex-1 items-center justify-center px-8">
            <View
              className="w-full items-center p-10 rounded-2xl border"
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
                ...shadows.card,
              }}>
              <FontAwesome name="clock-o" size={40} color={palette.accent} />
              <Text
                style={{
                  fontFamily: FONT.bold,
                  fontSize: 18,
                  color: colors.text,
                  marginTop: 16,
                }}>
                No searches yet.
              </Text>
              <Text
                style={{
                  fontFamily: FONT.regular,
                  fontSize: 14,
                  color: colors.textSecondary,
                  marginTop: 8,
                  textAlign: 'center',
                }}>
                Words you search on the Home tab will appear here.
              </Text>
            </View>
          </View>
        </FadeInView>
      ) : (
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: insets.bottom + 24,
            gap: 10,
          }}
          showsVerticalScrollIndicator={false}>
          <View className="flex-row justify-end mb-2">
            <Pressable
              onPress={() =>
                Alert.alert('Clear History', 'Remove all searched words?', [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Clear', style: 'destructive', onPress: clearHistory },
                ])
              }>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: colors.error }}>
                Clear All
              </Text>
            </Pressable>
          </View>

          {history.map((word, index) => (
            <FadeInView key={word} delay={index * 40}>
              <Pressable
                onPress={() => openWord(word)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  padding: 16,
                  borderRadius: 20,
                  backgroundColor: colors.card,
                  borderWidth: 1,
                  borderColor: colors.border,
                  ...shadows.card,
                }}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    backgroundColor: palette.primary + '18',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <FontAwesome name="book" size={18} color={palette.primary} />
                </View>
                <Text
                  style={{
                    flex: 1,
                    fontFamily: FONT.semibold,
                    fontSize: 17,
                    color: colors.text,
                    textTransform: 'capitalize',
                  }}>
                  {word}
                </Text>
                <FontAwesome name="chevron-right" size={14} color={colors.textSecondary} />
              </Pressable>
            </FadeInView>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
