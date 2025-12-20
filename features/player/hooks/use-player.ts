// src/features/player/hooks/usePlayer.ts
import { useEffect, useCallback } from "react";
import { Event, RepeatMode, Track } from "react-native-track-player";
import { audioEngine } from "@/core/audio/audio.engine";
import { usePlayerStore } from "../store/player.store";

export const usePlayer = () => {
  const {
    currentTrack,
    queue,
    isPlaying,
    isShuffleOn,
    repeatMode,
    setCurrentTrack,
    setQueue,
    setIsPlaying,
    toggleShuffle,
    cycleRepeatMode,
    updateProgress,
  } = usePlayerStore();

  // Initialize audio engine
  useEffect(() => {
    const init = async () => {
      if (!audioEngine.getIsInitialized()) {
        await audioEngine.initialize();
      }
    };
    init();
  }, []);

  // Listen to playback state changes
  useEffect(() => {
    const unsubscribe = audioEngine.addEventListener(
      Event.PlaybackState,
      async () => {
        const playing = await audioEngine.isPlaying();
        setIsPlaying(playing);
      },
    );

    return unsubscribe;
  }, [setIsPlaying]);

  // Listen to track changes
  useEffect(() => {
    const unsubscribe = audioEngine.addEventListener(
      Event.PlaybackActiveTrackChanged,
      async () => {
        const track = await audioEngine.getCurrentTrack();
        setCurrentTrack(track);
      },
    );

    return unsubscribe;
  }, [setCurrentTrack]);

  // Progress tracking
  useEffect(() => {
    let interval: number;

    if (isPlaying) {
      interval = setInterval(async () => {
        const progress = await audioEngine.getProgress();
        updateProgress(progress.position, progress.duration);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, updateProgress]);

  // Playback controls
  const play = useCallback(async () => {
    await audioEngine.play();
  }, []);

  const pause = useCallback(async () => {
    await audioEngine.pause();
  }, []);

  const togglePlayPause = useCallback(async () => {
    await audioEngine.togglePlayPause();
  }, []);

  const next = useCallback(async () => {
    await audioEngine.skipToNext();
  }, []);

  const previous = useCallback(async () => {
    await audioEngine.skipToPrevious();
  }, []);

  const seekTo = useCallback(async (position: number) => {
    await audioEngine.seekTo(position);
  }, []);

  // Queue management
  const playTrack = useCallback(
    async (track: Track, newQueue?: Track[]) => {
      if (newQueue) {
        await audioEngine.clearQueue();
        await audioEngine.addTracks(newQueue);
        setQueue(newQueue);
      }

      const trackIndex = (newQueue || queue).findIndex(
        (t) => t.id === track.id,
      );
      if (trackIndex !== -1) {
        await audioEngine.skipToTrack(trackIndex);
        await audioEngine.play();
      }
    },
    [queue, setQueue],
  );

  const addToQueue = useCallback(
    async (tracks: Track[]) => {
      await audioEngine.addTracks(tracks);
      setQueue([...queue, ...tracks]);
    },
    [queue, setQueue],
  );

  // Shuffle
  const handleShuffle = useCallback(async () => {
    toggleShuffle();
    if (!isShuffleOn) {
      await audioEngine.shuffleQueue();
    }
  }, [isShuffleOn, toggleShuffle]);

  // Repeat mode
  const handleRepeatMode = useCallback(async () => {
    cycleRepeatMode();

    const modes: Record<string, RepeatMode> = {
      off: RepeatMode.Off,
      all: RepeatMode.Queue,
      one: RepeatMode.Track,
    };

    const newMode =
      repeatMode === "off" ? "all" : repeatMode === "all" ? "one" : "off";

    await audioEngine.setRepeatMode(modes[newMode]);
  }, [repeatMode, cycleRepeatMode]);

  return {
    // State
    currentTrack,
    queue,
    isPlaying,
    isShuffleOn,
    repeatMode,

    // Controls
    play,
    pause,
    togglePlayPause,
    next,
    previous,
    seekTo,

    // Queue
    playTrack,
    addToQueue,

    // Settings
    handleShuffle,
    handleRepeatMode,
  };
};
