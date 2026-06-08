import { DrawerActions } from '@react-navigation/native';
import { Href, useNavigation, useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { AppIcon } from '@/components/ui/AppIcon';
import { palette } from '@/constants/theme';

interface HomeMenuButtonProps {
  color?: string;
  size?: number;
  variant?: 'onPrimary' | 'onBackground';
}

export function HomeMenuButton({
  color = palette.accent,
  size = 20,
  variant = 'onPrimary',
}: HomeMenuButtonProps) {
  const router = useRouter();
  const navigation = useNavigation();

  const goHome = () => {
    const routeNames = navigation.getState()?.routeNames ?? [];
    const isInsideDrawer =
      routeNames.includes('index') && routeNames.includes('history');

    if (isInsideDrawer) {
      navigation.dispatch(DrawerActions.closeDrawer());
      navigation.navigate('index' as never);
      return;
    }

    router.replace('/(drawer)' as Href);
  };

  const bg =
    variant === 'onBackground' ? 'rgba(20,184,166,0.12)' : 'rgba(15,23,42,0.35)';

  return (
    <Pressable
      onPress={goHome}
      accessibilityLabel="Go home"
      style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bg,
      }}>
      <AppIcon name="home-outline" size={size} color={color} />
    </Pressable>
  );
}
