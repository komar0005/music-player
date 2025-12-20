import { AudioAsset } from "@/domain/types/audio.types";
import type { Track } from "react-native-track-player";

export class TrackAdapter {
  public static fromAudioAsset(asset: AudioAsset): Track {
    return {
      id: asset.id,
      url: asset.uri,
      title: asset.filename.replace(/\.[^/.]+$/, ""), // Remove extension
      artist: asset.artist || "Unknown Artist",
      album: asset.albumName || "Unknown Album",
      duration: asset.duration,
      artwork: asset.artwork,
      genre: asset.genre,
    };
  }

  public static fromAudioAssets(assets: AudioAsset[]): Track[] {
    return assets.map((asset) => this.fromAudioAsset(asset));
  }
}
