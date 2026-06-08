import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance, Platform } from 'react-native';

const THEME_KEY = '@dictionary_theme';

type ColorScheme = 'light' | 'dark';

/** Native-only API; on web we toggle the `dark` class for NativeWind. */
function applyColorScheme(scheme: ColorScheme) {
  if (Platform.OS !== 'web' && typeof Appearance.setColorScheme === 'function') {
    Appearance.setColorScheme(scheme);
  }

  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', scheme === 'dark');
    document.documentElement.style.colorScheme = scheme;
  }
}

interface ThemeContextValue {
  colorScheme: ColorScheme;
  isReady: boolean;
  setColorScheme: (scheme: ColorScheme) => Promise<void>;
  toggleColorScheme: () => Promise<void>;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorScheme, setScheme] = useState<ColorScheme>('light');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY)
      .then((stored) => {
        if (stored === 'dark' || stored === 'light') {
          setScheme(stored);
          applyColorScheme(stored);
        }
      })
      .finally(() => setIsReady(true));
  }, []);

  const setColorScheme = useCallback(async (scheme: ColorScheme) => {
    setScheme(scheme);
    applyColorScheme(scheme);
    await AsyncStorage.setItem(THEME_KEY, scheme);
  }, []);

  const toggleColorScheme = useCallback(async () => {
    const next = colorScheme === 'dark' ? 'light' : 'dark';
    await setColorScheme(next);
  }, [colorScheme, setColorScheme]);

  const value = useMemo(
    () => ({ colorScheme, isReady, setColorScheme, toggleColorScheme }),
    [colorScheme, isReady, setColorScheme, toggleColorScheme]
  );

  if (!isReady) return null;

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

export function useAppColorScheme(): ColorScheme {
  return useTheme().colorScheme;
}
