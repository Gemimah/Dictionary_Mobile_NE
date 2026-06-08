import FontAwesome from '@expo/vector-icons/FontAwesome';
import { View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { FONT } from '@/constants/fonts';

/** Colored part-of-speech badges for quick scanning */
const POS_CONFIG: Record<
  string,
  { dot: string; color: string; bg: string; icon: React.ComponentProps<typeof FontAwesome>['name'] }
> = {
  noun: { dot: '🟦', color: '#3B82F6', bg: 'rgba(59,130,246,0.15)', icon: 'cube' },
  verb: { dot: '🟩', color: '#22C55E', bg: 'rgba(34,197,94,0.15)', icon: 'bolt' },
  adjective: { dot: '🟪', color: '#A855F7', bg: 'rgba(168,85,247,0.15)', icon: 'paint-brush' },
  adverb: { dot: '🟧', color: '#F97316', bg: 'rgba(249,115,22,0.15)', icon: 'flash' },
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
