import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { FadeInView } from '@/components/ui/FadeInView';
import type { DictionaryEntry } from '@/types/dictionary';
import { getAudioUrls } from '@/services/dictionaryApi';
import { brandGradient, darkText, palette, typography } from '@/constants/theme';
import { usePronunciationPlayer } from '@/hooks/usePronunciationPlayer';

import { PronunciationCompactButton, PronunciationControlPanel } from './PronunciationButton';

interface WordHeaderProps {
  entry: DictionaryEntry;
}

export function WordHeader({ entry }: WordHeaderProps) {
  const audioItems = getAudioUrls(entry.phonetics);
  const player = usePronunciationPlayer(audioItems);
  const phoneticText =
    entry.phonetic || entry.phonetics.find((p) => p.text)?.text || '';

  return (
    <FadeInView>
      <LinearGradient
        colors={[...brandGradient]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="px-5 pt-6 pb-8">
        <View className="flex-row items-start gap-4 flex-wrap">
          <Text
            style={{
              ...typography.wordTitle,
              color: darkText.heading,
              flexShrink: 1,
              textAlign: 'left',
            }}>
            {entry.word}
          </Text>
          {player.hasAudio ? <PronunciationCompactButton player={player} /> : null}
        </View>

        {phoneticText ? (
          <Text
            style={{
              ...typography.phonetics,
              color: darkText.definition,
              marginTop: 8,
              textAlign: 'left',
            }}>
            {phoneticText}
          </Text>
        ) : null}

        {player.hasAudio ? (
          <View className="mt-5 rounded-2xl p-4" style={{ backgroundColor: 'rgba(30,41,59,0.55)' }}>
            <PronunciationControlPanel player={player} />
          </View>
        ) : null}
      </LinearGradient>
    </FadeInView>
  );
}
