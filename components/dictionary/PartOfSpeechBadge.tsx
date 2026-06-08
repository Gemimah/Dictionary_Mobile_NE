import FontAwesome from '@expo/vector-icons/FontAwesome';
import { View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { FONT } from '@/constants/fonts';

/** Colored part-of-speech badges for quick scanning */
const POS_CONFIG: Record<
  string,
  { dot: string; color: string; bg: string; icon: React.ComponentProps<typeof FontAwesome>['name'] }
> = {
  noun: { dot: '🟩', color: '#14B8A6', bg: 'rgba(20,184,166,0.15)', icon: 'cube' },
  verb: { dot: '🟢', color: '#10B981', bg: 'rgba(16,185,129,0.15)', icon: 'bolt' },
  adjective: { dot: '🟪', color: '#7C3AED', bg: 'rgba(124,58,237,0.15)', icon: 'paint-brush' },
  adverb: { dot: '🟧', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', icon: 'flash' },
};

const DEFAULT = { dot: '⬜', color: '#94A3B8', bg: 'rgba(148,163,184,0.15)', icon: 'tag' as const };

export function PartOfSpeechBadge({ partOfSpeech }: { partOfSpeech: string }) {
  const key = partOfSpeech.toLowerCase();
  const config = POS_CONFIG[key] ?? DEFAULT;

  return (
    <View
      className="flex-row items-center gap-2 self-start px-4 py-2 rounded-full"
      style={{ backgroundColor: config.bg, borderWidth: 1, borderColor: config.color + '40' }}>
      <Text style={{ fontSize: 14 }}>{config.dot}</Text>
      <FontAwesome name={config.icon} size={13} color={config.color} />
      <Text
        className="capitalize"
        style={{ fontFamily: FONT.bold, fontSize: 14, color: config.color }}>
        {partOfSpeech}
      </Text>
    </View>
  );
}
