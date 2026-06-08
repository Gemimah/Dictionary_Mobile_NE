import type { TextStyle } from 'react-native';

export const FONT = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extrabold: 'Inter_800ExtraBold',
} as const;

export const fontFamily = FONT.regular;

export function fontForWeight(weight?: TextStyle['fontWeight']): string {
  if (weight === '800' || weight === '900') return FONT.extrabold;
  if (weight === '700' || weight === 'bold') return FONT.bold;
  if (weight === '600') return FONT.semibold;
  if (weight === '500') return FONT.medium;
  return FONT.regular;
}
