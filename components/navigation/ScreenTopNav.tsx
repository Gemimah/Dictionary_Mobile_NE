import { View } from 'react-native';

import { DrawerMenuButton } from '@/components/navigation/DrawerMenuButton';
import { HomeMenuButton } from '@/components/navigation/HomeMenuButton';
import { palette } from '@/constants/theme';

interface ScreenTopNavProps {
  variant?: 'onPrimary' | 'onBackground';
  iconColor?: string;
  /** Hide on Home — user is already on the search screen */
  showHome?: boolean;
}

/** Drawer (left) + optional Home (right) */
export function ScreenTopNav({
  variant = 'onBackground',
  iconColor = palette.primary,
  showHome = true,
}: ScreenTopNavProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
      }}>
      <DrawerMenuButton color={iconColor} variant={variant} />
      {showHome ? (
        <HomeMenuButton color={iconColor} variant={variant} />
      ) : (
        <View style={{ width: 40 }} />
      )}
    </View>
  );
}
