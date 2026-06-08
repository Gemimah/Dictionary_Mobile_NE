import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

import { ErrorState } from '@/components/dictionary/ErrorState';
import { WordDetailsView } from '@/components/dictionary/WordDetailsView';
import { AppHeader } from '@/components/navigation/AppHeader';
import { WordLoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { useWordSearch } from '@/hooks/useWordSearch';

export default function WordDetailScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const router = useRouter();
  const { word } = useLocalSearchParams<{ word: string }>();
  const decodedWord = decodeURIComponent(word ?? '');
  const normalizedWord = decodedWord.trim().toLowerCase();
  const { loading, searchedWord, entries, error, errorType, search } = useWordSearch();
  const [refreshing, setRefreshing] = useState(false);
  const searchRef = useRef(search);
  searchRef.current = search;

  // Fetch only when the word param changes (prevents infinite re-fetch loop)
  useEffect(() => {
    if (decodedWord) {
      void searchRef.current(decodedWord);
    }
  }, [decodedWord]);

  const goHomeToSearch = () => {
    router.replace('/(drawer)' as Href);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await search(decodedWord);
    setRefreshing(false);
  };

  const errorVariant =
    errorType === 'not_found'
      ? 'not_found'
      : errorType === 'network'
        ? 'network'
        : errorType === 'invalid'
          ? 'invalid'
          : 'generic';

  const errorTitle =
    errorType === 'not_found'
      ? 'Word not found.'
      : errorType === 'invalid'
        ? 'Invalid search'
        : errorType === 'network'
          ? 'Connection problem'
          : 'Something went wrong';

  const isCurrentRequest = searchedWord === normalizedWord;
  const isLoading = loading || !isCurrentRequest || (refreshing && !entries);
  const showError = Boolean(error) && isCurrentRequest && !loading;
  const showContent = Boolean(entries) && isCurrentRequest && !loading;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader
        title={decodedWord || 'Word Details'}
        subtitle={
          isLoading ? 'Loading...' : showError ? 'Something went wrong' : 'Definitions & Pronunciation'
        }
        showBack
        showHome
      />

      {isLoading ? (
        <WordLoadingSkeleton word={decodedWord} />
      ) : showError ? (
        <ErrorState
          title={errorTitle}
          message={
            errorType === 'network'
              ? 'Check your internet connection, then search again from the home screen.'
              : error!
          }
          variant={errorVariant}
          actionLabel="Search Again"
          onRetry={goHomeToSearch}
        />
      ) : showContent ? (
        <WordDetailsView entries={entries!} onRefresh={onRefresh} refreshing={refreshing} />
      ) : (
        <WordLoadingSkeleton word={decodedWord} />
      )}
    </View>
  );
}
