import { useCallback, useState } from 'react';

import { useAppStats } from '@/context/AppStatsContext';
import { useSearchHistory } from '@/context/SearchHistoryContext';
import { DictionaryApiError, fetchWord, getSearchValidationError } from '@/services/dictionaryApi';
import type { DictionaryEntry, DictionaryErrorType } from '@/types/dictionary';

export function useWordSearch() {
  const { addToHistory } = useSearchHistory();
  const { incrementSearchCount } = useAppStats();
  const [loading, setLoading] = useState(false);
  const [searchedWord, setSearchedWord] = useState<string | null>(null);
  const [entries, setEntries] = useState<DictionaryEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<DictionaryErrorType>(null);

  const search = useCallback(
    async (word: string, saveHistory = true) => {
      const trimmed = word.trim();
      const validationError = getSearchValidationError(word);

      if (validationError) {
        setSearchedWord(trimmed.toLowerCase());
        setError(validationError);
        setErrorType(validationError.includes('valid English') ? 'invalid' : 'unknown');
        setEntries(null);
        setLoading(false);
        return null;
      }

      const normalized = trimmed.toLowerCase();
      setSearchedWord(normalized);
      setLoading(true);
      setError(null);
      setErrorType(null);
      setEntries(null);

      try {
        const data = await fetchWord(trimmed);
        setEntries(data);
        void incrementSearchCount();
        if (saveHistory) void addToHistory(trimmed);
        return data;
      } catch (err) {
        if (err instanceof DictionaryApiError) {
          setError(err.message);
          setErrorType(err.type);
        } else {
          setError('An unexpected error occurred.');
          setErrorType('unknown');
        }
        return null;
      } finally {
        setLoading(false);
      }
    },
    [addToHistory, incrementSearchCount]
  );

  const reset = useCallback(() => {
    setSearchedWord(null);
    setEntries(null);
    setError(null);
    setErrorType(null);
    setLoading(false);
  }, []);

  return { loading, searchedWord, entries, error, errorType, search, reset };
}
