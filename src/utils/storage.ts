// src/utils/storage.ts

import type { Landmark, UserSettings } from '../types';

const STORAGE_KEYS = {
  LANDMARKS: 'localwhisper_landmarks',
  SETTINGS: 'localwhisper_settings',
  LAST_SYNC: 'localwhisper_last_sync'
} as const;

export const storage = {
  // Landmarks
  saveLandmarks: (landmarks: Landmark[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANDMARKS, JSON.stringify(landmarks));
      localStorage.setItem(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
    } catch (error) {
      console.error('Failed to save landmarks:', error);
    }
  },

  getLandmarks: (): Landmark[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LANDMARKS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to load landmarks:', error);
      return [];
    }
  },

  // Settings
  saveSettings: (settings: UserSettings): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  },

  getSettings: (): UserSettings | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load settings:', error);
      return null;
    }
  },

  // Last sync
  getLastSync: (): string | null => {
    try {
      return localStorage.getItem(STORAGE_KEYS.LAST_SYNC);
    } catch (error) {
      console.error('Failed to get last sync:', error);
      return null;
    }
  },

  // Clear all data
  clearAll: (): void => {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Failed to clear storage:', error);
    }
  }
};