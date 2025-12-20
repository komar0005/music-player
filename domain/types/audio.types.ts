export interface AudioAsset {
  id: string;
  filename: string;
  uri: string;
  duration: number;
  artist?: string;
  albumName?: string;
  artwork?: string;
  genre?: string;
  mediaType: "audio";
  creationTime: number;
  modificationTime: number;
}

export interface Album {
  id: string;
  title: string;
  artist?: string;
  trackCount: number;
  year?: number;
  artwork?: string;
}

export interface Artist {
  id: string;
  name: string;
  trackCount: number;
  albumCount: number;
}

export interface Genre {
  id: string;
  name: string;
  trackCount: number;
}

export type RepeatModeType = "off" | "all" | "one";

export type SortOption =
  | "title"
  | "artist"
  | "album"
  | "duration"
  | "dateAdded";
export type SortDirection = "asc" | "desc";

export interface LibraryFilters {
  searchQuery?: string;
  artist?: string;
  album?: string;
  genre?: string;
  sortBy?: SortOption;
  sortDirection?: SortDirection;
}
