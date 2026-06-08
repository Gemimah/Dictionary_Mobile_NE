import { Audio } from 'expo-av';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cancelAnimation, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

import { useAppStats } from '@/context/AppStatsContext';
import type { AudioItem } from '@/services/dictionaryApi';

export type PlaybackState = 'idle' | 'loading' | 'playing' | 'paused';

export function usePronunciationPlayer(audioItems: AudioItem[]) {
  const soundRef = useRef<Audio.Sound | null>(null);
  const { incrementAudioPlayCount } = useAppStats();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [state, setState] = useState<PlaybackState>('idle');
  const [audioError, setAudioError] = useState('');
  const scale = useSharedValue(1);

  const audioUrl = audioItems[selectedIndex]?.audio ?? '';

  const resetAnimation = useCallback(() => {
    cancelAnimation(scale);
    scale.value = 1;
  }, [scale]);

  const startPulse = useCallback(() => {
    scale.value = withRepeat(
      withSequence(withTiming(1.08, { duration: 400 }), withTiming(1, { duration: 400 })),
      -1,
      true
    );
  }, [scale]);

  const unloadSound = useCallback(async () => {
    try {
      await soundRef.current?.stopAsync();
      await soundRef.current?.unloadAsync();
    } catch {
      // ignore cleanup errors
    }
    soundRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      void unloadSound();
    };
  }, [unloadSound]);

  useEffect(() => {
    void unloadSound();
    setState('idle');
    setAudioError('');
    resetAnimation();
  }, [audioUrl, unloadSound, resetAnimation]);

  const play = useCallback(async () => {
    if (!audioUrl) return;
    setAudioError('');

    if (state === 'paused' && soundRef.current) {
      try {
        await soundRef.current.playAsync();
        setState('playing');
        startPulse();
      } catch {
        setState('idle');
        setAudioError('Could not resume audio. Please try again.');
      }
      return;
    }

    if (state === 'playing' || state === 'loading') return;

    try {
      setState('loading');
      await unloadSound();
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
      const { sound } = await Audio.Sound.createAsync({ uri: audioUrl });
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          setState('idle');
          resetAnimation();
          void sound.unloadAsync();
          soundRef.current = null;
        }
      });
      soundRef.current = sound;
      await sound.playAsync();
      void incrementAudioPlayCount();
      setState('playing');
      startPulse();
    } catch {
      setState('idle');
      soundRef.current = null;
      setAudioError('Audio cannot be played. Please try again.');
    }
  }, [audioUrl, state, unloadSound, incrementAudioPlayCount, startPulse, resetAnimation]);

  const pause = useCallback(async () => {
    if (state !== 'playing' || !soundRef.current) return;
    try {
      await soundRef.current.pauseAsync();
      setState('paused');
      resetAnimation();
    } catch {
      setAudioError('Could not pause audio.');
    }
  }, [state, resetAnimation]);

  const stop = useCallback(async () => {
    if (state !== 'playing' && state !== 'paused') return;
    await unloadSound();
    setState('idle');
    resetAnimation();
  }, [state, unloadSound, resetAnimation]);

  const toggleCompact = useCallback(async () => {
    if (state === 'playing') await pause();
    else await play();
  }, [state, play, pause]);

  const selectVariant = useCallback(
    async (index: number) => {
      if (index === selectedIndex) return;
      await unloadSound();
      setState('idle');
      setAudioError('');
      resetAnimation();
      setSelectedIndex(index);
    },
    [selectedIndex, unloadSound, resetAnimation]
  );

  const statusText =
    state === 'loading'
      ? 'Loading...'
      : state === 'playing'
        ? 'Playing...'
        : state === 'paused'
          ? 'Paused'
          : 'Ready';

  return {
    audioItems,
    audioUrl,
    selectedIndex,
    state,
    audioError,
    scale,
    statusText,
    hasAudio: audioItems.length > 0 && Boolean(audioUrl),
    play,
    pause,
    stop,
    toggleCompact,
    selectVariant,
  };
}
