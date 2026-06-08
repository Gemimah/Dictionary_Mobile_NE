import { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  Pressable,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { Text } from '@/components/ui/Text';
import Colors from '@/constants/Colors';
import { FONT } from '@/constants/fonts';
import { borderRadius, spacing, typography } from '@/constants/theme';
import { useColorScheme } from '@/components/useColorScheme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: React.ComponentProps<typeof FontAwesome>['name'];
  secureToggle?: boolean;
}

export function Input({
  label,
  error,
  icon,
  secureToggle,
  secureTextEntry,
  style,
  ...props
}: InputProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(secureTextEntry);

  return (
    <View style={styles.wrapper}>
      {label && (
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      )}
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.inputBg,
            borderColor: error ? colors.error : focused ? colors.primary : colors.border,
          },
          focused && styles.focused,
        ]}>
        {icon && (
          <FontAwesome name={icon} size={16} color={colors.textSecondary} style={styles.icon} />
        )}
        <TextInput
          style={[styles.input, { color: colors.text, fontFamily: FONT.regular }, style]}
          placeholderTextColor={colors.textSecondary}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          secureTextEntry={hidden}
          {...props}
        />
        {secureToggle && (
          <Pressable onPress={() => setHidden(!hidden)} hitSlop={8}>
            <FontAwesome
              name={hidden ? 'eye-slash' : 'eye'}
              size={16}
              color={colors.textSecondary}
            />
          </Pressable>
        )}
      </View>
      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  label: {
    ...typography.caption,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    paddingHorizontal: spacing.md,
    minHeight: 52,
  },
  focused: {
    borderWidth: 2,
  },
  icon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
    paddingVertical: spacing.md - 2,
  },
  error: {
    ...typography.small,
    marginLeft: spacing.xs,
  },
});
