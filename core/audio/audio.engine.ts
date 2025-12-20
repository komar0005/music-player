import TrackPlayer, {
  AppKilledPlaybackBehavior,
  Capability,
  Event,
  PlaybackState,
  Progress,
  RepeatMode,
  State,
  Track,
} from "react-native-track-player";
import { AudioEngineError } from "./audio.engine.error";
import { EmitterSubscription } from "react-native";

// Types
interface AudioEngineConfig {
  capabilities?: Capability[];
  notificationCapabilities?: Capability[];
  compactCapabilities?: Capability[];
}

type EventCallback = (data?: any) => void;

// Main AudioEngine Class with Singleton Pattern
export class AudioEngine {
  private static instance: AudioEngine | null = null;
  private isInitialized = false;
  private eventListeners: Map<Event, Set<EventCallback>> = new Map();
  private unsubscribers: EmitterSubscription[] = [];

  private constructor() {}

  public static getInstance(): AudioEngine {
    if (!AudioEngine.instance) {
      AudioEngine.instance = new AudioEngine();
    }
    return AudioEngine.instance;
  }

  public static resetInstance(): void {
    if (AudioEngine.instance) {
      AudioEngine.instance.destroy();
      AudioEngine.instance = null;
    }
  }

  // Initialization
  public async initialize(config?: AudioEngineConfig): Promise<void> {
    if (this.isInitialized) {
      console.warn("Audio engine already initialized");
      return;
    }

    try {
      await TrackPlayer.setupPlayer();

      await TrackPlayer.updateOptions({
        android: {
          appKilledPlaybackBehavior: AppKilledPlaybackBehavior.ContinuePlayback,
        },
        capabilities: config?.capabilities || this.getDefaultCapabilities(),
        notificationCapabilities:
          config?.notificationCapabilities ||
          this.getDefaultNotificationCapabilities(),
      });

      this.setupNativeEventListeners();
      this.isInitialized = true;
      console.info("Audio engine initialized successfully");
    } catch (error) {
      throw new AudioEngineError("Failed to initialize audio engine", error);
    }
  }

  private getDefaultCapabilities(): Capability[] {
    return [
      Capability.Play,
      Capability.Pause,
      Capability.SkipToNext,
      Capability.SkipToPrevious,
      Capability.SeekTo,
      Capability.Stop,
    ];
  }

  private getDefaultCompactCapabilities(): Capability[] {
    return [
      Capability.Play,
      Capability.Pause,
      Capability.SkipToNext,
      Capability.SkipToPrevious,
    ];
  }

  private getDefaultNotificationCapabilities(): Capability[] {
    return [
      Capability.Play,
      Capability.Pause,
      Capability.SkipToNext,
      Capability.SkipToPrevious,
    ];
  }

  // Observer Pattern - Setup native listeners
  private setupNativeEventListeners(): void {
    const events: Event[] = [
      Event.PlaybackState,
      Event.PlaybackActiveTrackChanged,
      Event.PlaybackQueueEnded,
      Event.PlaybackError,
      Event.RemotePlay,
      Event.RemotePause,
      Event.RemoteNext,
      Event.RemotePrevious,
      Event.RemoteSeek,
      Event.RemoteStop,
    ];

    events.forEach((event) => {
      const unsubscribe = TrackPlayer.addEventListener(event, (data) => {
        this.notifyListeners(event, data);
      });
      this.unsubscribers.push(unsubscribe);
    });
  }

  // Observer Pattern - Notify listeners
  private notifyListeners(event: Event, data?: any): void {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.forEach((callback) => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in event listener for ${event}:`, error);
        }
      });
    }
  }

  // Observer Pattern - Subscribe to events
  public addEventListener(event: Event, callback: EventCallback): () => void {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, new Set());
    }

    this.eventListeners.get(event)!.add(callback);

    return () => {
      const listeners = this.eventListeners.get(event);
      if (listeners) {
        listeners.delete(callback);
        if (listeners.size === 0) {
          this.eventListeners.delete(event);
        }
      }
    };
  }

  // Cleanup
  public async destroy(): Promise<void> {
    try {
      this.unsubscribers.forEach((unsubscribe) => unsubscribe.remove());
      this.unsubscribers = [];

      this.eventListeners.clear();

      // Reset player
      await TrackPlayer.reset();

      this.isInitialized = false;
      console.info("Audio engine destroyed successfully");
    } catch (error) {
      throw new AudioEngineError("Failed to destroy audio engine", error);
    }
  }

  private ensureInitialized(): void {
    if (!this.isInitialized) {
      throw new AudioEngineError(
        "Audio engine not initialized. Call initialize() first.",
      );
    }
  }

  // Queue Management
  public async addTracks(
    tracks: Track[],
    insertBefore?: number,
  ): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.add(tracks, insertBefore);
    } catch (error) {
      throw new AudioEngineError("Failed to add tracks", error);
    }
  }

  public async removeTrack(trackId: number): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.remove(trackId);
    } catch (error) {
      throw new AudioEngineError("Failed to remove track", error);
    }
  }

  public async removeTracks(trackIds: number[]): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.remove(trackIds);
    } catch (error) {
      throw new AudioEngineError("Failed to remove tracks", error);
    }
  }

  public async clearQueue(): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.reset();
    } catch (error) {
      throw new AudioEngineError("Failed to clear queue", error);
    }
  }

  // Playback Controls
  public async play(): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.play();
    } catch (error) {
      throw new AudioEngineError("Failed to play", error);
    }
  }

  public async pause(): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.pause();
    } catch (error) {
      throw new AudioEngineError("Failed to pause", error);
    }
  }

  public async stop(): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.stop();
    } catch (error) {
      throw new AudioEngineError("Failed to stop", error);
    }
  }

  public async togglePlayPause(): Promise<void> {
    const isPlaying = await this.isPlaying();
    if (isPlaying) {
      await this.pause();
    } else {
      await this.play();
    }
  }

  // Navigation
  public async skipToNext(): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.skipToNext();
    } catch (error) {
      throw new AudioEngineError("Failed to skip to next", error);
    }
  }

  public async skipToPrevious(): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.skipToPrevious();
    } catch (error) {
      throw new AudioEngineError("Failed to skip to previous", error);
    }
  }

  public async skipToTrack(trackIndex: number): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.skip(trackIndex);
    } catch (error) {
      throw new AudioEngineError("Failed to skip to track", error);
    }
  }

  public async seekTo(position: number): Promise<void> {
    this.ensureInitialized();
    try {
      if (position < 0) {
        throw new Error("Position cannot be negative");
      }
      await TrackPlayer.seekTo(position);
    } catch (error) {
      throw new AudioEngineError("Failed to seek", error);
    }
  }

  // Settings
  public async setRepeatMode(mode: RepeatMode): Promise<void> {
    this.ensureInitialized();
    try {
      await TrackPlayer.setRepeatMode(mode);
    } catch (error) {
      throw new AudioEngineError("Failed to set repeat mode", error);
    }
  }

  public async setVolume(volume: number): Promise<void> {
    this.ensureInitialized();
    try {
      const clampedVolume = Math.max(0, Math.min(1, volume));
      await TrackPlayer.setVolume(clampedVolume);
    } catch (error) {
      throw new AudioEngineError("Failed to set volume", error);
    }
  }

  // State Queries
  public async getPlaybackState(): Promise<PlaybackState> {
    this.ensureInitialized();
    try {
      return await TrackPlayer.getPlaybackState();
    } catch (error) {
      throw new AudioEngineError("Failed to get playback state", error);
    }
  }

  public async getCurrentTrack(): Promise<Track | null> {
    this.ensureInitialized();
    try {
      const track = await TrackPlayer.getActiveTrack();
      return track ?? null;
    } catch (error) {
      console.error("Failed to get current track:", error);
      return null;
    }
  }

  public async getCurrentTrackIndex(): Promise<number | undefined> {
    this.ensureInitialized();
    try {
      return await TrackPlayer.getActiveTrackIndex();
    } catch (error) {
      console.error("Failed to get current track index:", error);
      return undefined;
    }
  }

  public async getTrack(index: number): Promise<Track | null> {
    this.ensureInitialized();
    try {
      const track = await TrackPlayer.getTrack(index);
      return track ?? null;
    } catch (error) {
      console.error("Failed to get track:", error);
      return null;
    }
  }

  public async getQueue(): Promise<Track[]> {
    this.ensureInitialized();
    try {
      return await TrackPlayer.getQueue();
    } catch (error) {
      console.error("Failed to get queue:", error);
      return [];
    }
  }

  public async getProgress(): Promise<Progress> {
    this.ensureInitialized();
    try {
      return await TrackPlayer.getProgress();
    } catch (error) {
      throw new AudioEngineError("Failed to get progress", error);
    }
  }

  public async getDuration(): Promise<number> {
    this.ensureInitialized();
    try {
      const progress = await TrackPlayer.getProgress();
      return progress.duration;
    } catch (error) {
      console.error("Failed to get duration:", error);
      return 0;
    }
  }

  public async isPlaying(): Promise<boolean> {
    this.ensureInitialized();
    try {
      const playbackState = await this.getPlaybackState();
      return playbackState.state === State.Playing;
    } catch (error) {
      console.error("Failed to check if playing:", error);
      return false;
    }
  }

  public async shuffleQueue(): Promise<void> {
    this.ensureInitialized();
    try {
      const queue = await this.getQueue();
      const currentIndex = await this.getCurrentTrackIndex();
      if (!currentIndex) return;

      if (queue.length <= 1) {
        return;
      }

      if (currentIndex === null) {
        const shuffled = this.shuffleArray([...queue]);
        await TrackPlayer.reset();
        await TrackPlayer.add(shuffled);
        return;
      }

      const currentTrack = queue[currentIndex];
      const remainingTracks = queue.filter(
        (_, index) => index !== currentIndex,
      );
      const shuffledRemaining = this.shuffleArray(remainingTracks);

      await TrackPlayer.reset();
      await TrackPlayer.add([currentTrack, ...shuffledRemaining]);
      await TrackPlayer.skip(0);
    } catch (error) {
      throw new AudioEngineError("Failed to shuffle queue", error);
    }
  }

  // Fisher-Yates shuffle algorithm
  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Utility methods
  public getIsInitialized(): boolean {
    return this.isInitialized;
  }

  public async getRepeatMode(): Promise<RepeatMode> {
    this.ensureInitialized();
    try {
      return await TrackPlayer.getRepeatMode();
    } catch (error) {
      throw new AudioEngineError("Failed to get repeat mode", error);
    }
  }

  public async getVolume(): Promise<number> {
    this.ensureInitialized();
    try {
      return await TrackPlayer.getVolume();
    } catch (error) {
      throw new AudioEngineError("Failed to get volume", error);
    }
  }
}

export const audioEngine = AudioEngine.getInstance();
