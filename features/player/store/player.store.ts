// src/features/player/store/player.store.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Track } from "react-native-track-player";

interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  isShuffleOn: boolean;
  repeatMode: "off" | "all" | "one";
  volume: number;
  position: number;
  duration: number;

  // Actions
  setCurrentTrack: (track: Track | null) => void;
  setQueue: (queue: Track[]) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  toggleShuffle: () => void;
  cycleRepeatMode: () => void;
  setVolume: (volume: number) => void;
  updateProgress: (position: number, duration: number) => void;
  reset: () => void;
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set) => ({
      currentTrack: null,
      queue: [],
      isPlaying: false,
      isShuffleOn: false,
      repeatMode: "off",
      volume: 1,
      position: 0,
      duration: 0,

      setCurrentTrack: (currentTrack) => set({ currentTrack }),
      setQueue: (queue) => set({ queue }),
      setIsPlaying: (isPlaying) => set({ isPlaying }),

      toggleShuffle: () =>
        set((state) => ({
          isShuffleOn: !state.isShuffleOn,
        })),

      cycleRepeatMode: () =>
        set((state) => {
          const modes: Array<"off" | "all" | "one"> = ["off", "all", "one"];
          const currentIndex = modes.indexOf(state.repeatMode);
          const nextIndex = (currentIndex + 1) % modes.length;
          return { repeatMode: modes[nextIndex] };
        }),

      setVolume: (volume) => set({ volume }),

      updateProgress: (position, duration) => set({ position, duration }),

      reset: () =>
        set({
          currentTrack: null,
          queue: [],
          isPlaying: false,
          position: 0,
          duration: 0,
        }),
    }),
    {
      name: "player-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        queue: state.queue,
        repeatMode: state.repeatMode,
        isShuffleOn: state.isShuffleOn,
        volume: state.volume,
      }),
    },
  ),
);
