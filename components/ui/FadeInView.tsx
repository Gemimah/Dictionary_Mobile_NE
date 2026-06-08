import { StyleProp, ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

interface FadeInViewProps {
  children: React.ReactNode;
  delay?: number;
  fromBottom?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function FadeInView({ children, delay = 0, fromBottom = true, style }: FadeInViewProps) {
  const entering = fromBottom
    ? FadeInDown.delay(delay).duration(450).springify()
    : FadeIn.delay(delay).duration(400);

  return (
    <Animated.View entering={entering} style={style}>
      {children}
    </Animated.View>
  );
}
