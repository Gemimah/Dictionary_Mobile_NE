import { View } from 'react-native';

import { AppIcon, type AppIconName } from '@/components/ui/AppIcon';
import { Text } from '@/components/ui/Text';
import { typography } from '@/constants/theme';

const POS_CONFIG: Record<string, { color: string; bg: string; icon: AppIconName }> = {
  noun: { color: '#14B8A6', bg: 'rgba(20,184,166,0.15)', icon: 'cube-outline' },
  verb: { color: '#10B981', bg: 'rgba(16,185,129,0.15)', icon: 'flash-outline' },
  adjective: { color: '#7C3AED', bg: 'rgba(124,58,237,0.15)', icon: 'color-palette-outline' },
  adverb: { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', icon: 'speedometer-outline' },
};

const DEFAULT = { color: '#94A3B8', bg: 'rgba(148,163,184,0.15)', icon: 'pricetag-outline' as const };

export function PartOfSpeechBadge({ partOfSpeech }: { partOfSpeech: string }) {
  const key = partOfSpeech.toLowerCase();
  const config = POS_CONFIG[key] ?? DEFAULT;

  return (
    <View
      className="flex-row items-center gap-2 self-start px-4 py-2 rounded-full"
      style={{ backgroundColor: config.bg, borderWidth: 1, borderColor: config.color + '40' }}>
      <AppIcon name={config.icon} size={13} color={config.color} />
      <Text style={{ ...typography.label, color: config.color, textTransform: 'capitalize' }}>
        {partOfSpeech}
      </Text>
    </View>
  );
}
