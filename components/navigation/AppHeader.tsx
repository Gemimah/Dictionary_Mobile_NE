import FontAwesome from '@expo/vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/ui/Text';
import { darkText, palette } from '@/constants/theme';

import { DrawerMenuButton } from '@/components/navigation/DrawerMenuButton';
import { HomeMenuButton } from '@/components/navigation/HomeMenuButton';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  showHome?: boolean;
  showDrawer?: boolean;
}

export function AppHeader({
  title = 'Dictionary Explorer',
  subtitle,
  showBack = false,
  showHome = false,
  showDrawer = false,
}: AppHeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={[palette.primary, palette.primaryDark]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ paddingTop: insets.top + 8, paddingBottom: 14, paddingHorizontal: 16 }}>
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          {showBack ? (
            <Pressable
              onPress={() => router.back()}
              className="w-10 h-10 rounded-full items-center justify-center"
              style={{ backgroundColor: 'rgba(31,41,55,0.35)' }}
              accessibilityLabel="Go back">
              <FontAwesome name="arrow-left" size={18} color={palette.accent} />
            </Pressable>
          ) : showDrawer ? (
            <DrawerMenuButton />
          ) : (
            <View className="w-10" />
          )}
        </View>

        <View className="flex-1 items-center px-2">
          <View className="flex-row items-center gap-2">
            <FontAwesome name="book" size={18} color={palette.accent} />
            <Text style={{ color: darkText.heading, fontSize: 18, fontWeight: '700' }} numberOfLines={1}>
              {title}
            </Text>
          </View>
          {subtitle ? (
            <Text style={{ color: darkText.secondary, fontSize: 12, marginTop: 2 }} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>

        {showHome ? (
          <HomeMenuButton />
        ) : (
          <View className="w-10" />
        )}
      </View>
    </LinearGradient>
  );
}
