import { Image, StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/Colors';
import { borderRadius } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

type AvatarSize = 'sm' | 'md' | 'lg';

interface AvatarProps {
  name: string;
  imageUri?: string;
  size?: AvatarSize;
}

const sizeMap: Record<AvatarSize, number> = { sm: 36, md: 48, lg: 64 };

export function Avatar({ name, imageUri, size = 'md' }: AvatarProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const dimension = sizeMap[size];
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  if (imageUri) {
    return (
      <Image
        source={{ uri: imageUri }}
        style={[styles.image, { width: dimension, height: dimension, borderRadius: dimension / 2 }]}
      />
    );
  }

  return (
    <View
      style={[
        styles.placeholder,
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
          backgroundColor: colors.primary,
        },
      ]}>
      <Text style={[styles.initials, { fontSize: dimension * 0.35 }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    resizeMode: 'cover',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#fff',
    fontWeight: '700',
  },
});
