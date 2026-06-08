import { Platform, StyleSheet } from 'react-native';

import { FONT } from './fonts';

/** Design system: 60% neutral · 30% surfaces · 10% brand accent */
export const palette = {
  primary: '#14B8A6',
  primaryDark: '#0D9488',
  primaryLight: '#2DD4BF',
  secondary: '#7C3AED',
  secondaryDark: '#6D28D9',
  accent: '#F59E0B',
  accentLight: '#FBBF24',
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
  slate950: '#0F172A',
  black: '#000000',
};

export const brandGradient = [palette.primary, palette.secondary] as const;

export const lightText = {
  primary: '#111827',
  secondary: '#4B5563',
  example: '#6B7280',
};

export const darkText = {
  heading: '#F8FAFC',
  primary: '#E5E7EB',
  definition: '#E5E7EB',
  example: '#9CA3AF',
  secondary: '#9CA3AF',
};

export const darkSurface = {
  background: '#0F172A',
  card: '#111827',
  border: '#1F2937',
  input: '#1F2937',
};

/** Reading-first scale — Inter, fixed sizes (not ad-hoc) */
export const fontSizes = {
  wordTitle: 32,
  phonetics: 18,
  sectionTitle: 20,
  body: 16,
  example: 14,
  label: 12,
  small: 11,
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
  /** Word header on detail screen — 32 bold, slight tracking */
  wordTitle: {
    fontFamily: FONT.bold,
    fontSize: fontSizes.wordTitle,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: 0.4,
  },
  phonetics: {
    fontFamily: FONT.medium,
    fontSize: fontSizes.phonetics,
    fontWeight: '500' as const,
    lineHeight: 26,
    letterSpacing: 0.2,
  },
  /** Section titles — Meanings, Examples */
  sectionTitle: {
    fontFamily: FONT.semibold,
    fontSize: fontSizes.sectionTitle,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: 0.3,
  },
  /** Definition body — most important for readability */
  definition: {
    fontFamily: FONT.regular,
    fontSize: fontSizes.body,
    fontWeight: '400' as const,
    lineHeight: 26,
  },
  example: {
    fontFamily: FONT.regular,
    fontSize: fontSizes.example,
    fontWeight: '400' as const,
    lineHeight: 22,
    fontStyle: 'italic' as const,
  },
  /** Small caps-style labels — noun, Definition, Example */
  label: {
    fontFamily: FONT.semibold,
    fontSize: fontSizes.label,
    fontWeight: '600' as const,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase' as const,
  },
  h1: {
    fontFamily: FONT.bold,
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 36,
    letterSpacing: 0.3,
  },
  h2: {
    fontFamily: FONT.bold,
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
    letterSpacing: 0.3,
  },
  h3: {
    fontFamily: FONT.semibold,
    fontSize: fontSizes.sectionTitle,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: 0.3,
  },
  body: {
    fontFamily: FONT.regular,
    fontSize: fontSizes.body,
    fontWeight: '400' as const,
    lineHeight: 26,
  },
  bodyMedium: {
    fontFamily: FONT.medium,
    fontSize: fontSizes.body,
    fontWeight: '500' as const,
    lineHeight: 26,
  },
  bodyBold: {
    fontFamily: FONT.semibold,
    fontSize: fontSizes.body,
    fontWeight: '600' as const,
    lineHeight: 26,
  },
  caption: {
    fontFamily: FONT.regular,
    fontSize: fontSizes.example,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  small: {
    fontFamily: FONT.regular,
    fontSize: fontSizes.small,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
};

/** Inner padding for reading-heavy cards */
export const cardContentPadding = spacing.md;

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
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 8 },
    android: { elevation: 6 },
    default: {},
  }),
  lg: Platform.select({
    ios: { shadowColor: '#14B8A6', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.18, shadowRadius: 16 },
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
