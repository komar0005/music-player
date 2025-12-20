import AsyncStorage from "@react-native-async-storage/async-storage";

interface StorageKeys {
  PLAYLISTS: "playlists";
  CURRENT_QUEUE: "current_queue";
  PLAYER_STATE: "player_state";
  FAVORITES: "favorites";
  SETTINGS: "settings";
}

export class StorageService {
  private static instance: StorageService;

  private readonly KEYS: StorageKeys = {
    PLAYLISTS: "playlists",
    CURRENT_QUEUE: "current_queue",
    PLAYER_STATE: "player_state",
    FAVORITES: "favorites",
    SETTINGS: "settings",
  };

  private constructor() {}

  public static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  public async save<T>(key: keyof StorageKeys, data: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(data);
      await AsyncStorage.setItem(this.KEYS[key], jsonValue);
    } catch (error) {
      console.error(`Error saving ${key}:`, error);
      throw error;
    }
  }

  public async load<T>(key: keyof StorageKeys): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(this.KEYS[key]);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Error loading ${key}:`, error);
      return null;
    }
  }

  public async remove(key: keyof StorageKeys): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.KEYS[key]);
    } catch (error) {
      console.error(`Error removing ${key}:`, error);
    }
  }

  public async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error("Error clearing storage:", error);
    }
  }
}

export const storageService = StorageService.getInstance();
