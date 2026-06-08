import { View } from 'react-native';

import { AppIcon, type AppIconName } from '@/components/ui/AppIcon';
import { Button } from '@/components/ui';
import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { palette, shadows } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

interface ErrorStateProps {
  title: string;
  message: string;
  icon?: AppIconName;
  onRetry?: () => void;
  actionLabel?: string;
  variant?: 'not_found' | 'network' | 'invalid' | 'generic';
}

export function ErrorState({
  title,
  message,
  icon,
  onRetry,
  actionLabel = 'Search Again',
  variant = 'generic',
}: ErrorStateProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const iconName: AppIconName =
    icon ??
    (variant === 'not_found'
      ? 'book-outline'
      : variant === 'network'
        ? 'cloud-offline-outline'
        : variant === 'invalid'
          ? 'warning-outline'
          : 'alert-circle-outline');
  const iconColor = variant === 'network' ? palette.warning : palette.error;
  const iconBg =
    variant === 'network'
      ? colorScheme === 'dark'
        ? 'rgba(245,158,11,0.15)'
        : '#FFFBEB'
      : colorScheme === 'dark'
        ? 'rgba(239,68,68,0.15)'
        : '#FEF2F2';

  return (
    <FadeInView fromBottom={false} style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 24,
          paddingVertical: 32,
        }}>
        <View
          style={{
            width: '100%',
            maxWidth: 400,
            borderRadius: 20,
            padding: 32,
            alignItems: 'center',
            backgroundColor: colors.card,
            borderWidth: 1,
            borderColor: colors.border,
            ...shadows.card,
          }}>
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 20,
              backgroundColor: iconBg,
            }}>
            <AppIcon name={iconName} size={36} color={iconColor} />
          </View>

          <Text
            style={{
              fontFamily: FONT.bold,
              fontSize: 20,
              color: colors.text,
              textAlign: 'center',
              marginBottom: 8,
            }}>
            {title}
          </Text>

          <Text
            style={{
              fontFamily: FONT.regular,
              fontSize: 16,
              lineHeight: 24,
              color: colors.textSecondary,
              textAlign: 'center',
              marginBottom: 24,
            }}>
            {message}
          </Text>

          {onRetry ? <Button title={actionLabel} onPress={onRetry} fullWidth /> : null}
        </View>
      </View>
    </FadeInView>
  );
}
