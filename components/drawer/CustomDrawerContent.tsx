import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import { useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon, type AppIconName } from '@/components/ui/AppIcon';
import { Text } from '@/components/ui/Text';
import { useSearchHistory } from '@/context/SearchHistoryContext';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { palette } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

type DrawerRoute = 'index' | 'history' | 'settings';

const NAV_ITEMS: {
  route: DrawerRoute;
  label: string;
  icon: AppIconName;
  iconActive: AppIconName;
}[] = [
  { route: 'index', label: 'Home', icon: 'home-outline', iconActive: 'home' },
  { route: 'history', label: 'History', icon: 'time-outline', iconActive: 'time' },
  { route: 'settings', label: 'Settings', icon: 'settings-outline', iconActive: 'settings' },
];

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { history, loading, clearHistory } = useSearchHistory();

  const activeRoute = props.state.routes[props.state.index]?.name as DrawerRoute;

  const closeDrawer = () => props.navigation.closeDrawer();

  const navigateTo = (route: DrawerRoute) => {
    closeDrawer();
    props.navigation.navigate(route);
  };

  const openWord = (word: string) => {
    closeDrawer();
    router.push({ pathname: '/word/[word]', params: { word } });
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{
        flexGrow: 1,
        paddingTop: insets.top + 8,
        backgroundColor: colors.background,
      }}>
      <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
        <View className="flex-row items-center gap-3">
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              backgroundColor: palette.primary + '22',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <AppIcon name="book-outline" size={22} color={palette.primary} />
          </View>
          <View>
            <Text style={{ fontFamily: FONT.bold, fontSize: 18, color: colors.text }}>
              Dictionary Explorer
            </Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: colors.textSecondary }}>
              LexiTech Solutions
            </Text>
          </View>
        </View>
      </View>

      <View style={{ paddingHorizontal: 12, gap: 4 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = activeRoute === item.route;
          return (
            <Pressable
              key={item.route}
              onPress={() => navigateTo(item.route)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                paddingHorizontal: 16,
                paddingVertical: 14,
                borderRadius: 14,
                backgroundColor: isActive ? palette.primary + '18' : 'transparent',
                borderWidth: isActive ? 1 : 0,
                borderColor: isActive ? palette.primary + '44' : 'transparent',
              }}>
              <AppIcon
                name={isActive ? item.iconActive : item.icon}
                size={20}
                color={isActive ? palette.primary : colors.textSecondary}
              />
              <Text
                style={{
                  fontFamily: isActive ? FONT.bold : FONT.semibold,
                  fontSize: 16,
                  color: isActive ? palette.primary : colors.text,
                }}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View
        style={{
          marginTop: 20,
          marginHorizontal: 20,
          height: 1,
          backgroundColor: colors.border,
        }}
      />

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: 12,
        }}>
        <View className="flex-row items-center gap-2">
          <AppIcon name="time-outline" size={18} color={palette.primary} />
          <Text style={{ fontFamily: FONT.bold, fontSize: 15, color: colors.text }}>
            Recent Searches
          </Text>
        </View>
        {history.length > 0 ? (
          <Pressable
            onPress={() =>
              Alert.alert('Clear History', 'Remove all searched words?', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Clear', style: 'destructive', onPress: clearHistory },
              ])
            }>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 12, color: colors.error }}>
              Clear
            </Text>
          </Pressable>
        ) : null}
      </View>

      {loading ? (
        <ActivityIndicator color={palette.primary} style={{ marginTop: 24 }} />
      ) : history.length === 0 ? (
        <View style={{ paddingHorizontal: 20, paddingVertical: 16 }}>
          <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: colors.textSecondary }}>
            No searches yet. Look up a word on Home to build your history.
          </Text>
        </View>
      ) : (
        <View style={{ paddingHorizontal: 12, paddingBottom: insets.bottom + 20 }}>
          {history.slice(0, 12).map((word) => (
            <Pressable
              key={word}
              onPress={() => openWord(word)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingHorizontal: 16,
                paddingVertical: 12,
                marginBottom: 4,
                borderRadius: 12,
              }}>
              <AppIcon name="search-outline" size={16} color={colors.textSecondary} />
              <Text
                style={{
                  flex: 1,
                  fontFamily: FONT.medium,
                  fontSize: 16,
                  color: colors.text,
                  textTransform: 'capitalize',
                }}>
                {word}
              </Text>
              <AppIcon name="chevron-forward" size={14} color={colors.textSecondary} />
            </Pressable>
          ))}
          {history.length > 12 ? (
            <Pressable onPress={() => navigateTo('history')} style={{ padding: 12 }}>
              <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: palette.primary }}>
                View all {history.length} searches →
              </Text>
            </Pressable>
          ) : null}
        </View>
      )}
    </DrawerContentScrollView>
  );
}
