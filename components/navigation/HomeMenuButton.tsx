import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DrawerActions } from '@react-navigation/native';
import { Href, useNavigation, useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { palette } from '@/constants/theme';

interface HomeMenuButtonProps {
  color?: string;
  size?: number;
  variant?: 'onPrimary' | 'onBackground';
}

export function HomeMenuButton({
  color = palette.accent,
  size = 18,
  variant = 'onPrimary',
}: HomeMenuButtonProps) {
  const router = useRouter();
  const navigation = useNavigation();

  const goHome = () => {
    const routeNames = navigation.getState()?.routeNames ?? [];
    const isInsideDrawer =
      routeNames.includes('index') && routeNames.includes('history');

    if (isInsideDrawer) {
      // Only close drawer when this screen is inside the drawer navigator
      navigation.dispatch(DrawerActions.closeDrawer());
      navigation.navigate('index' as never);
      return;
    }

    // Word detail and other stack screens — no drawer here, just go home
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
      <FontAwesome name="home" size={size} color={color} />
    </Pressable>
  );
}
