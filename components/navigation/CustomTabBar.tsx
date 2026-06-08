import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon, type AppIconName } from '@/components/ui/AppIcon';
import { Text } from '@/components/ui/Text';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { shadows } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

const TAB_ICONS: Record<string, { outline: AppIconName; filled: AppIconName }> = {
  index: { outline: 'home-outline', filled: 'home' },
  settings: { outline: 'settings-outline', filled: 'settings' },
};

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <View
      style={{
        position: 'absolute',
        bottom: insets.bottom + 12,
        left: 16,
        right: 16,
        flexDirection: 'row',
        backgroundColor: colors.card,
        borderRadius: 28,
        paddingVertical: 10,
        paddingHorizontal: 6,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.card,
      }}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.title ?? route.name;
        const isFocused = state.index === index;
        const tint = isFocused ? colors.primary : colors.tabIconDefault;
        const icons = TAB_ICONS[route.name] ?? { outline: 'ellipse-outline', filled: 'ellipse' };
        const iconName = isFocused ? icons.filled : icons.outline;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 6,
              borderRadius: 20,
              backgroundColor: isFocused ? colors.primary + '14' : 'transparent',
            }}>
            <AppIcon name={iconName} size={22} color={tint} />
            <Text
              style={{
                fontFamily: isFocused ? FONT.semibold : FONT.medium,
                fontSize: 11,
                color: tint,
                marginTop: 4,
              }}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
