import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/components/ui/Text';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { palette } from '@/constants/theme';

function SkeletonBlock({
  width,
  height,
  backgroundColor,
}: {
  width: string | number;
  height: number;
  backgroundColor: string;
}) {
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
  }, [opacity]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        { width: width as `${number}%`, height, borderRadius: 8, backgroundColor },
        style,
      ]}
    />
  );
}

export function SearchLoadingSkeleton() {
  const colorScheme = useColorScheme() ?? 'light';
  const skeletonColor = colorScheme === 'dark' ? '#374151' : '#E2E8F0';

  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 24, gap: 16 }}>
      <SkeletonBlock width="60%" height={32} backgroundColor={skeletonColor} />
      <SkeletonBlock width="100%" height={16} backgroundColor={skeletonColor} />
      <SkeletonBlock width="90%" height={16} backgroundColor={skeletonColor} />
      <View style={{ marginTop: 16, gap: 12 }}>
        <SkeletonBlock width="100%" height={100} backgroundColor={skeletonColor} />
        <SkeletonBlock width="100%" height={100} backgroundColor={skeletonColor} />
      </View>
    </View>
  );
}

interface WordLoadingSkeletonProps {
  word?: string;
}

export function WordLoadingSkeleton({ word }: WordLoadingSkeletonProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const skeletonColor = colorScheme === 'dark' ? '#374151' : '#E2E8F0';

  return (
    <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 16 }}>
      <View style={{ alignItems: 'center', paddingVertical: 24 }}>
        <ActivityIndicator size="large" color={palette.primary} />
        <Text
          style={{
            fontFamily: FONT.semibold,
            fontSize: 16,
            color: colors.text,
            marginTop: 16,
            textAlign: 'center',
          }}>
          {word ? `Looking up "${word}"...` : 'Looking up word...'}
        </Text>
        <Text
          style={{
            fontFamily: FONT.regular,
            fontSize: 14,
            color: colors.textSecondary,
            marginTop: 6,
            textAlign: 'center',
          }}>
          Fetching definitions from the dictionary
        </Text>
      </View>

      <View style={{ gap: 16, marginTop: 8 }}>
        <SkeletonBlock width="50%" height={40} backgroundColor={skeletonColor} />
        <SkeletonBlock width="30%" height={20} backgroundColor={skeletonColor} />
        <SkeletonBlock width="100%" height={120} backgroundColor={skeletonColor} />
        <SkeletonBlock width="100%" height={120} backgroundColor={skeletonColor} />
        <SkeletonBlock width="100%" height={80} backgroundColor={skeletonColor} />
      </View>
    </View>
  );
}
