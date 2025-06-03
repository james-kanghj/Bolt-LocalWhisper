// src/context/AppContext.tsx

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, AppAction, Landmark, UserSettings } from '../types';
import { landmarks } from '../data/landmarks';
import { storage } from '../utils/storage';

const initialSettings: UserSettings = {
  soundEnabled: true,
  vibrationEnabled: true,
  proximityDistance: 100,
  language: 'ko',
  darkMode: false,
  offlineMode: false,
  autoPlayAudio: true,
  notifications: {
    proximity: true,
    audio: true
  }
};

const initialState: AppState = {
  landmarks: landmarks,
  selectedLandmark: null,
  userLocation: null,
  settings: storage.getSettings() || initialSettings,
  isLoading: false,
  error: null,
  proximityStatuses: new Map(),
  offlineData: {
    landmarks: storage.getLandmarks(),
    lastSync: storage.getLastSync()
  }
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LANDMARKS':
      return { ...state, landmarks: action.payload };
    
    case 'SET_SELECTED_LANDMARK':
      return { ...state, selectedLandmark: action.payload };
    
    case 'SET_USER_LOCATION':
      return { ...state, userLocation: action.payload };
    
    case 'UPDATE_SETTINGS':
      const newSettings = { ...state.settings, ...action.payload };
      storage.saveSettings(newSettings);
      return { ...state, settings: newSettings };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'UPDATE_PROXIMITY_STATUS':
      const newStatuses = new Map(state.proximityStatuses);
      newStatuses.set(action.payload.landmarkId, action.payload.status);
      return { ...state, proximityStatuses: newStatuses };
    
    case 'SET_OFFLINE_DATA':
      storage.saveLandmarks(action.payload.landmarks);
      return {
        ...state,
        offlineData: action.payload
      };
    
    case 'CLEAR_OFFLINE_DATA':
      storage.clearAll();
      return {
        ...state,
        offlineData: {
          landmarks: [],
          lastSync: null
        }
      };
    
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  getNearbyLandmarks: (radius?: number) => Landmark[];
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Get nearby landmarks based on user location
  const getNearbyLandmarks = (radius?: number) => {
    if (!state.userLocation) return [];
    const maxDistance = radius || state.settings.proximityDistance;
    
    return state.landmarks.filter(landmark => {
      // Simple distance calculation (you might want to use a more accurate formula)
      const latDiff = Math.abs(landmark.lat - state.userLocation!.lat);
      const lngDiff = Math.abs(landmark.lng - state.userLocation!.lng);
      const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111000; // Rough conversion to meters
      
      return distance <= maxDistance;
    });
  };

  // Apply dark mode
  useEffect(() => {
    if (state.settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.settings.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch, getNearbyLandmarks }}>
      {children}
    </AppContext.Provider>
  );
};