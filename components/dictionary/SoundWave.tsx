import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { palette } from '@/constants/theme';

function Bar({ delay }: { delay: number }) {
  const height = useSharedValue(6);

  useEffect(() => {
    height.value = withDelay(
      delay,
      withRepeat(
        withSequence(withTiming(18, { duration: 300 }), withTiming(6, { duration: 300 })),
        -1,
        true
      )
    );
  }, [delay, height]);

  const style = useAnimatedStyle(() => ({
    height: height.value,
  }));

  return (
    <Animated.View
      style={[{ width: 3, borderRadius: 2, backgroundColor: palette.accent, marginHorizontal: 2 }, style]}
    />
  );
}

export function SoundWave() {
  return (
    <View className="flex-row items-center h-6 mx-2">
      <Bar delay={0} />
      <Bar delay={100} />
      <Bar delay={200} />
      <Bar delay={150} />
      <Bar delay={50} />
    </View>
  );
}
