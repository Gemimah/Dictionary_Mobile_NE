import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon, type AppIconName } from '@/components/ui/AppIcon';

import Colors from '@/constants/Colors';
import { borderRadius, spacing, typography } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

interface ListItemProps {
  title: string;
  subtitle?: string;
  icon?: AppIconName;
  iconColor?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
}

export function ListItem({
  title,
  subtitle,
  icon,
  iconColor,
  onPress,
  rightElement,
}: ListItemProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.item,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && onPress && { opacity: 0.7 },
      ]}>
      {icon && (
        <View style={[styles.iconBox, { backgroundColor: (iconColor ?? colors.primary) + '18' }]}>
          <AppIcon name={icon} size={20} color={iconColor ?? colors.primary} />
        </View>
      )}
      <View style={styles.textBlock}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
        )}
      </View>
      {rightElement ?? (
        onPress && <AppIcon name="chevron-forward" size={16} color={colors.textSecondary} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: spacing.md,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    flex: 1,
  },
  title: {
    ...typography.bodyBold,
  },
  subtitle: {
    ...typography.caption,
    marginTop: 2,
  },
});
