import * as MusicLibrary from "expo-music-library";
import { TrackAdapter } from "@/core/adapters/track.adapter";
import type { Track } from "react-native-track-player";
import { Album, Artist, AudioAsset } from "@/domain/types/audio.types";

export class MusicLibraryService {
  private static instance: MusicLibraryService;

  private constructor() {}

  public static getInstance(): MusicLibraryService {
    if (!MusicLibraryService.instance) {
      MusicLibraryService.instance = new MusicLibraryService();
    }
    return MusicLibraryService.instance;
  }

  public async requestPermissions(): Promise<boolean> {
    const { status } = await MusicLibrary.getPermissionsAsync();

    if (status === "undetermined") {
      const { status: newStatus } =
        await MusicLibrary.requestPermissionsAsync();
      return newStatus === "granted";
    }

    return status === "granted";
  }

  public async getAllTracks(options?: {
    limit?: number;
    offset?: number;
  }): Promise<AudioAsset[]> {
    try {
      const result = await MusicLibrary.getAssetsAsync({
        first: options?.limit ?? 100,
        after: options?.offset?.toString(),
      });

      return result.assets;
    } catch (error) {
      console.error("Error fetching tracks:", error);
      return [];
    }
  }

  public async getAlbums(): Promise<Album[]> {
    try {
      const res = await MusicLibrary.getAlbumsAsync();

      return res.map(({ assetCount, ...rest }) => ({
        ...rest,
        trackCount: assetCount,
      }));
    } catch (error) {
      console.error("Error fetching albums:", error);
      return [];
    }
  }

  public async getArtists(): Promise<Artist[]> {
    try {
      const res = await MusicLibrary.getArtistsAsync();
      return res.map(({ assetCount, title, albumSongs, ...rest }) => ({
        ...rest,
        albumCount: albumSongs,
        trackCount: assetCount,
        name: title,
      }));
    } catch (error) {
      console.error("Error fetching artists:", error);
      return [];
    }
  }

  public async getTracksByAlbum(albumId: string): Promise<AudioAsset[]> {
    try {
      const result = await MusicLibrary.getAssetsAsync({
        album: albumId,
        first: 1000,
      });
      return result.assets;
    } catch (error) {
      console.error("Error fetching tracks by album:", error);
      return [];
    }
  }

  public async searchTracks(query: string): Promise<AudioAsset[]> {
    const allTracks = await this.getAllTracks({ limit: 1000 });
    return allTracks.filter((track) =>
      track.filename.toLowerCase().includes(query.toLowerCase()),
    );
  }

  public convertToTrackPlayerFormat(asset: AudioAsset): Track {
    return TrackAdapter.fromAudioAsset(asset);
  }
}

export const musicLibraryService = MusicLibraryService.getInstance();
