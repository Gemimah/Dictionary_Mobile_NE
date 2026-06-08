import FontAwesome from '@expo/vector-icons/FontAwesome';
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { Text } from '@/components/ui/Text';
import { usePronunciationPlayer } from '@/hooks/usePronunciationPlayer';
import { getAudioLabel, type AudioItem } from '@/services/dictionaryApi';
import { palette } from '@/constants/theme';
import { FONT } from '@/constants/fonts';

import { SoundWave } from './SoundWave';

function ControlButton({
  onPress,
  disabled,
  icon,
  label,
  variant = 'default',
}: {
  onPress: () => void;
  disabled?: boolean;
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  variant?: 'default' | 'stop';
}) {
  const bg =
    variant === 'stop' ? 'rgba(239,68,68,0.85)' : palette.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={label}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 999,
        backgroundColor: bg,
        opacity: disabled ? 0.45 : 1,
      }}>
      <FontAwesome name={icon} size={14} color="#FFFFFF" />
      <Text style={{ fontFamily: FONT.semibold, fontSize: 14, color: '#FFFFFF' }}>{label}</Text>
    </Pressable>
  );
}

export function PronunciationCompactButton({ player }: { player: ReturnType<typeof usePronunciationPlayer> }) {
  const { state, scale, toggleCompact } = player;
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (!player.hasAudio) return null;

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={() => void toggleCompact()}
        disabled={state === 'loading'}
        style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: 'rgba(31,41,55,0.5)',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        accessibilityLabel={state === 'playing' ? 'Pause pronunciation' : 'Play pronunciation'}>
        {state === 'loading' ? (
          <ActivityIndicator size="small" color={palette.accent} />
        ) : state === 'playing' ? (
          <FontAwesome name="pause" size={18} color={palette.accent} />
        ) : state === 'paused' ? (
          <FontAwesome name="play" size={18} color={palette.accent} />
        ) : (
          <FontAwesome name="volume-up" size={20} color={palette.accent} />
        )}
      </Pressable>
    </Animated.View>
  );
}

export function PronunciationControlPanel({ player }: { player: ReturnType<typeof usePronunciationPlayer> }) {
  const { audioItems, selectedIndex, state, audioError, statusText, play, pause, stop, selectVariant } = player;

  if (!player.hasAudio) return null;

  return (
    <View style={{ gap: 14 }}>
      {audioItems.length > 1 ? (
        <View style={{ gap: 8 }}>
          <Text style={{ fontFamily: FONT.semibold, fontSize: 13, color: '#D1D5DB' }}>
            Pronunciations
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {audioItems.map((item, index) => {
              const selected = index === selectedIndex;
              return (
                <Pressable
                  key={item.audio}
                  onPress={() => void selectVariant(index)}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: selected ? palette.primary : 'rgba(255,255,255,0.2)',
                    backgroundColor: selected ? palette.primary + '33' : 'rgba(255,255,255,0.08)',
                  }}>
                  <Text
                    style={{
                      fontFamily: selected ? FONT.bold : FONT.medium,
                      fontSize: 13,
                      color: selected ? '#F3F4F6' : '#CBD5E1',
                    }}>
                    {getAudioLabel(item, index)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      ) : null}

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <ControlButton
          onPress={() => void play()}
          disabled={state === 'loading' || state === 'playing'}
          icon="play"
          label={state === 'paused' ? 'Resume' : 'Play'}
        />
        <ControlButton
          onPress={() => void pause()}
          disabled={state !== 'playing'}
          icon="pause"
          label="Pause"
        />
        <ControlButton
          onPress={() => void stop()}
          disabled={state !== 'playing' && state !== 'paused'}
          icon="stop"
          label="Stop"
          variant="stop"
        />
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        {state === 'loading' ? (
          <ActivityIndicator size="small" color={palette.accent} />
        ) : state === 'playing' ? (
          <SoundWave />
        ) : (
          <FontAwesome
            name={state === 'paused' ? 'pause-circle' : 'volume-up'}
            size={18}
            color={palette.accent}
          />
        )}
        <Text style={{ fontFamily: FONT.medium, fontSize: 14, color: '#D1D5DB' }}>{statusText}</Text>
      </View>

      {audioError ? (
        <Text style={{ fontFamily: FONT.regular, fontSize: 12, color: '#FCA5A5' }}>{audioError}</Text>
      ) : null}
    </View>
  );
}

/** @deprecated Use usePronunciationPlayer + PronunciationCompactButton / PronunciationControlPanel */
export function PronunciationSection({
  audioItems,
  compact,
}: {
  audioItems: AudioItem[];
  compact?: boolean;
  light?: boolean;
}) {
  const player = usePronunciationPlayer(audioItems);
  if (compact) return <PronunciationCompactButton player={player} />;
  return <PronunciationControlPanel player={player} />;
}

export function PronunciationControls({
  audioUrl,
  compact,
}: {
  audioUrl: string;
  compact?: boolean;
  light?: boolean;
}) {
  return (
    <PronunciationSection
      audioItems={audioUrl ? [{ audio: audioUrl }] : []}
      compact={compact}
    />
  );
}
