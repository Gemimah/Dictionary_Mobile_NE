import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const HISTORY_KEY = '@dictionary_search_history';
const MAX_HISTORY = 30;

interface SearchHistoryContextValue {
  history: string[];
  loading: boolean;
  addToHistory: (word: string) => Promise<void>;
  clearHistory: () => Promise<void>;
  refreshHistory: () => Promise<void>;
}

const SearchHistoryContext = createContext<SearchHistoryContextValue | null>(null);

export function SearchHistoryProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshHistory = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem(HISTORY_KEY);
      setHistory(stored ? JSON.parse(stored) : []);
    } catch {
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshHistory();
  }, [refreshHistory]);

  const addToHistory = useCallback(async (word: string) => {
    const normalized = word.trim().toLowerCase();
    if (!normalized) return;

    setHistory((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== normalized);
      const updated = [normalized, ...filtered].slice(0, MAX_HISTORY);
      void AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearHistory = useCallback(async () => {
    setHistory([]);
    await AsyncStorage.removeItem(HISTORY_KEY);
  }, []);

  const value = useMemo(
    () => ({ history, loading, addToHistory, clearHistory, refreshHistory }),
    [history, loading, addToHistory, clearHistory, refreshHistory]
  );

  return <SearchHistoryContext.Provider value={value}>{children}</SearchHistoryContext.Provider>;
}

export function useSearchHistory() {
  const context = useContext(SearchHistoryContext);
  if (!context) {
    throw new Error('useSearchHistory must be used within SearchHistoryProvider');
  }
  return context;
}
