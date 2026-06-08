import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

export type AppIconName = ComponentProps<typeof Ionicons>['name'];

/** Consistent Ionicons wrapper — outline by default, filled for active states */
export function AppIcon(props: ComponentProps<typeof Ionicons>) {
  return <Ionicons {...props} />;
}
