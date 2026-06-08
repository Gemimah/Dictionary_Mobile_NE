import { Platform, StyleSheet } from 'react-native';

import { FONT } from './fonts';

export const palette = {
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  primaryLight: '#3B82F6',
  accent: '#2563EB',
  secondary: '#0EA5E9',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  white: '#FFFFFF',
  gray50: '#F8FAFC',
  gray100: '#F1F5F9',
  gray200: '#E2E8F0',
  gray500: '#64748B',
  gray700: '#334155',
  gray800: '#1E293B',
  gray900: '#111827',
  black: '#000000',
};

export const darkText = {
  heading: '#F3F4F6',
  definition: '#E5E7EB',
  example: '#CBD5E1',
  secondary: '#D1D5DB',
};

export const darkSurface = {
  background: '#111827',
  card: '#1F2937',
  border: '#374151',
  input: '#374151',
};

export const fontSizes = {
  wordTitle: 42,
  phonetics: 20,
  definition: 18,
  example: 17,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const typography = {
  wordTitle: { fontFamily: FONT.extrabold, fontSize: 42, fontWeight: '800' as const, lineHeight: 48 },
  phonetics: { fontFamily: FONT.medium, fontSize: 20, fontWeight: '500' as const, lineHeight: 28 },
  definition: { fontFamily: FONT.regular, fontSize: 18, fontWeight: '400' as const, lineHeight: 28 },
  example: { fontFamily: FONT.regular, fontSize: 17, fontWeight: '400' as const, lineHeight: 26 },
  h1: { fontFamily: FONT.bold, fontSize: 32, fontWeight: '700' as const, lineHeight: 40 },
  h2: { fontFamily: FONT.bold, fontSize: 24, fontWeight: '700' as const, lineHeight: 32 },
  h3: { fontFamily: FONT.semibold, fontSize: 20, fontWeight: '600' as const, lineHeight: 28 },
  body: { fontFamily: FONT.regular, fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  bodyBold: { fontFamily: FONT.semibold, fontSize: 16, fontWeight: '600' as const, lineHeight: 24 },
  caption: { fontFamily: FONT.regular, fontSize: 14, fontWeight: '400' as const, lineHeight: 20 },
  small: { fontFamily: FONT.regular, fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
};

export const shadows = {
  sm: Platform.select({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
    android: { elevation: 2 },
    default: {},
  }),
  md: Platform.select({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 6 },
    android: { elevation: 4 },
    default: {},
  }),
  card: Platform.select({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8 },
    android: { elevation: 6 },
    default: {},
  }),
  lg: Platform.select({
    ios: { shadowColor: '#2563EB', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 16 },
    android: { elevation: 8 },
    default: {},
  }),
};

export const meaningCardStyle = {
  backgroundColor: darkSurface.card,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: darkSurface.border,
  ...shadows.card,
};

export const globalStyles = StyleSheet.create({
  screen: { flex: 1 },
});
