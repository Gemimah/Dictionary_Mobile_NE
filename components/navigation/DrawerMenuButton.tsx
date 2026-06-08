import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DrawerActions } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import { Pressable } from 'react-native';

import { palette } from '@/constants/theme';

interface DrawerMenuButtonProps {
  color?: string;
  size?: number;
  variant?: 'onPrimary' | 'onBackground';
}

export function DrawerMenuButton({
  color = palette.accent,
  size = 20,
  variant = 'onPrimary',
}: DrawerMenuButtonProps) {
  const navigation = useNavigation();

  const bg =
    variant === 'onBackground' ? 'rgba(20,184,166,0.12)' : 'rgba(15,23,42,0.35)';

  return (
    <Pressable
      onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      accessibilityLabel="Open menu"
      style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bg,
      }}>
      <FontAwesome name="bars" size={size} color={color} />
    </Pressable>
  );
}
