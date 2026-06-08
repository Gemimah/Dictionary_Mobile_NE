import { Text as RNText, TextProps, StyleSheet } from 'react-native';

import { fontForWeight } from '@/constants/fonts';

/** Text with Inter font applied automatically */
export function Text({ style, ...props }: TextProps) {
  const flat = StyleSheet.flatten(style);
  const family = fontForWeight(flat?.fontWeight);

  return <RNText style={[{ fontFamily: family }, style]} {...props} />;
}
