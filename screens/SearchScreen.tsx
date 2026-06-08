import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Keyboard, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeDashboard } from '@/components/home/HomeDashboard';
import { ScreenTopNav } from '@/components/navigation/ScreenTopNav';
import { PopularWords } from '@/components/home/PopularWords';
import { WordOfTheDay } from '@/components/home/WordOfTheDay';
import { AppIcon } from '@/components/ui/AppIcon';
import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import { useAppStats } from '@/context/AppStatsContext';
import { useSearchHistory } from '@/context/SearchHistoryContext';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { getSearchValidationError } from '@/services/dictionaryApi';
import { brandGradient, darkText, palette, shadows } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { refreshStats } = useAppStats();
  const { history, refreshHistory } = useSearchHistory();
  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState('');

  useFocusEffect(
    useCallback(() => {
      void refreshStats();
      void refreshHistory();
    }, [refreshStats, refreshHistory])
  );

  const handleSearch = () => {
    Keyboard.dismiss();
    setValidationError('');

    const validationError = getSearchValidationError(query);
    if (validationError) {
      setValidationError(validationError);
      return;
    }

    router.push({
      pathname: '/word/[word]',
      params: { word: query.trim().toLowerCase() },
    });
  };

  return (
    <ScrollView
      className="flex-1 bg-background dark:bg-background-dark"
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 32 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={[...brandGradient]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="px-5 pb-8 items-center"
        style={{ paddingTop: insets.top + 16 }}>
        <View
          style={{
            position: 'absolute',
            top: insets.top + 12,
            left: 20,
            right: 20,
            zIndex: 1,
          }}>
          <ScreenTopNav variant="onPrimary" iconColor={palette.accent} showHome={false} />
        </View>
        <View
          style={{
            marginTop: 28,
            width: 64,
            height: 64,
            borderRadius: 20,
            backgroundColor: 'rgba(15,23,42,0.25)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <AppIcon name="book-outline" size={32} color={palette.accent} />
        </View>
        <Text
          style={{
            fontFamily: FONT.extrabold,
            fontSize: 28,
            color: darkText.heading,
            marginTop: 8,
          }}>
          Dictionary Explorer
        </Text>
        <Text
          style={{
            fontFamily: FONT.regular,
            fontSize: 16,
            color: darkText.secondary,
            marginTop: 6,
            textAlign: 'center',
          }}>
          Search any English word instantly
        </Text>
      </LinearGradient>

      <View className="px-5 -mt-5">
        <FadeInView delay={60}>
          <View
            style={{
              marginBottom: 14,
              padding: 16,
              borderRadius: 16,
              backgroundColor: colors.card,
              borderWidth: 1,
              borderColor: colors.border,
              ...shadows.card,
            }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 18, color: colors.text }}>
              {getGreeting()}! 👋
            </Text>
            <Text
              style={{
                fontFamily: FONT.regular,
                fontSize: 15,
                color: colors.textSecondary,
                marginTop: 6,
                lineHeight: 22,
              }}>
              {history.length > 0
                ? 'Welcome back to Dictionary Explorer. Search a new word or pick one from your history.'
                : 'Welcome to Dictionary Explorer. Type any English word below to see its meaning, examples, and pronunciation.'}
            </Text>
          </View>
        </FadeInView>

        <WordOfTheDay />

        <FadeInView>
          <View
            className="bg-white dark:bg-card-dark rounded-2xl p-5 border border-slate-100 dark:border-border-dark"
            style={shadows.card}>
            <View
              className="flex-row items-center bg-slate-50 dark:bg-background-dark rounded-2xl px-5 border border-slate-200 dark:border-border-dark"
              style={{ minHeight: 60 }}>
              <AppIcon name="search-outline" size={22} color={palette.accent} />
              <TextInput
                className="flex-1 ml-3 text-slate-900 dark:text-definition-dark"
                style={{ fontFamily: FONT.regular, fontSize: 18, minHeight: 60 }}
                placeholder="Enter a word..."
                placeholderTextColor="#94A3B8"
                value={query}
                onChangeText={(t) => {
                  setQuery(t);
                  setValidationError('');
                }}
                onSubmitEditing={handleSearch}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
              />
            </View>

            <Pressable
              onPress={handleSearch}
              className="mt-4 rounded-2xl items-center justify-center flex-row gap-2 active:opacity-90"
              style={{ backgroundColor: palette.primary, minHeight: 56 }}>
              <AppIcon name="search" size={20} color="#F3F4F6" />
              <Text style={{ fontFamily: FONT.bold, fontSize: 17, color: '#F3F4F6' }}>
                Search
              </Text>
            </Pressable>

            {validationError ? (
              <Text className="text-error text-sm mt-3 font-medium">⚠ {validationError}</Text>
            ) : null}
          </View>
        </FadeInView>

        <HomeDashboard />
        <PopularWords />
      </View>
    </ScrollView>
  );
}
