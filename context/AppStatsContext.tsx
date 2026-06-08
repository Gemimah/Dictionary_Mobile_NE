import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const SEARCH_COUNT_KEY = '@dictionary_total_searches';
const AUDIO_PLAYS_KEY = '@dictionary_audio_plays';

interface AppStatsContextValue {
  totalSearches: number;
  audioPlays: number;
  loading: boolean;
  incrementSearchCount: () => Promise<void>;
  incrementAudioPlayCount: () => Promise<void>;
  refreshStats: () => Promise<void>;
}

const AppStatsContext = createContext<AppStatsContextValue | null>(null);

async function readCount(key: string): Promise<number> {
  try {
    const stored = await AsyncStorage.getItem(key);
    const value = stored ? parseInt(stored, 10) : 0;
    return Number.isFinite(value) ? value : 0;
  } catch {
    return 0;
  }
}

export function AppStatsProvider({ children }: { children: React.ReactNode }) {
  const [totalSearches, setTotalSearches] = useState(0);
  const [audioPlays, setAudioPlays] = useState(0);
  const [loading, setLoading] = useState(true);

  const refreshStats = useCallback(async () => {
    const [searches, plays] = await Promise.all([
      readCount(SEARCH_COUNT_KEY),
      readCount(AUDIO_PLAYS_KEY),
    ]);
    setTotalSearches(searches);
    setAudioPlays(plays);
    setLoading(false);
  }, []);

  useEffect(() => {
    void refreshStats();
  }, [refreshStats]);

  const incrementSearchCount = useCallback(async () => {
    setTotalSearches((prev) => {
      const next = prev + 1;
      void AsyncStorage.setItem(SEARCH_COUNT_KEY, String(next));
      return next;
    });
  }, []);

  const incrementAudioPlayCount = useCallback(async () => {
    setAudioPlays((prev) => {
      const next = prev + 1;
      void AsyncStorage.setItem(AUDIO_PLAYS_KEY, String(next));
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      totalSearches,
      audioPlays,
      loading,
      incrementSearchCount,
      incrementAudioPlayCount,
      refreshStats,
    }),
    [totalSearches, audioPlays, loading, incrementSearchCount, incrementAudioPlayCount, refreshStats]
  );

  return <AppStatsContext.Provider value={value}>{children}</AppStatsContext.Provider>;
}

export function useAppStats() {
  const context = useContext(AppStatsContext);
  if (!context) {
    throw new Error('useAppStats must be used within AppStatsProvider');
  }
  return context;
}
