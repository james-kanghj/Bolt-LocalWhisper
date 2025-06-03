import { openDB } from 'idb';
import type { Landmark, UserSettings } from '../types';

const DB_NAME = 'localwhisper-db';
const DB_VERSION = 1;

// Initialize the database
export const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Create a store for landmarks
      if (!db.objectStoreNames.contains('landmarks')) {
        db.createObjectStore('landmarks', { keyPath: 'id' });
      }
      
      // Create a store for user settings
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings');
      }
    }
  });
};

// Landmarks Storage
export const storeLandmarks = async (landmarks: Landmark[]) => {
  const db = await initDB();
  const tx = db.transaction('landmarks', 'readwrite');
  
  for (const landmark of landmarks) {
    await tx.store.put(landmark);
  }
  
  return tx.done;
};

export const getLandmarks = async (): Promise<Landmark[]> => {
  const db = await initDB();
  return db.getAll('landmarks');
};

export const getLandmarkById = async (id: string): Promise<Landmark | undefined> => {
  const db = await initDB();
  return db.get('landmarks', id);
};

// User Settings Storage
export const getDefaultSettings = (): UserSettings => ({
  language: 'en',
  audioEnabled: true,
  notificationsEnabled: true,
  offlineMode: false,
  darkMode: false
});

export const saveUserSettings = async (settings: UserSettings) => {
  const db = await initDB();
  return db.put('settings', settings, 'user-settings');
};

export const getUserSettings = async (): Promise<UserSettings> => {
  const db = await initDB();
  const settings = await db.get('settings', 'user-settings');
  return settings || getDefaultSettings();
};

// Check if app is online
export const isOnline = (): boolean => {
  return navigator.onLine;
};