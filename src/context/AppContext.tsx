import React, { createContext, useReducer, useContext, useEffect } from 'react';
import { AppState, AppAction, Landmark, UserSettings } from '../types';
import { landmarks } from '../data/landmarks';
import { 
  storeLandmarks, 
  getLandmarks, 
  getUserSettings, 
  saveUserSettings, 
  getDefaultSettings,
  isOnline 
} from '../utils/storage';

// Initial state
const initialState: AppState = {
  landmarks: [],
  currentLocation: null,
  nearbyLandmarks: [],
  selectedLandmark: null,
  isAudioPlaying: false,
  userSettings: getDefaultSettings(),
  isOffline: !isOnline()
};

// Reducer function
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LANDMARKS':
      return { ...state, landmarks: action.payload };
    
    case 'SET_CURRENT_LOCATION':
      return { ...state, currentLocation: action.payload };
    
    case 'SET_NEARBY_LANDMARKS':
      return { ...state, nearbyLandmarks: action.payload };
    
    case 'SET_SELECTED_LANDMARK':
      return { ...state, selectedLandmark: action.payload };
    
    case 'SET_AUDIO_PLAYING':
      return { ...state, isAudioPlaying: action.payload };
    
    case 'UPDATE_USER_SETTINGS':
      return { 
        ...state, 
        userSettings: { ...state.userSettings, ...action.payload } 
      };
    
    case 'SET_OFFLINE_STATUS':
      return { ...state, isOffline: action.payload };
    
    default:
      return state;
  }
};

// Create context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  findNearbyLandmarks: (threshold: number) => void;
  selectLandmark: (landmark: Landmark | null) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load initial data
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Store mock landmarks in IndexedDB (in a real app, this would come from an API)
        await storeLandmarks(landmarks);
        
        // Load landmarks from IndexedDB
        const storedLandmarks = await getLandmarks();
        dispatch({ type: 'SET_LANDMARKS', payload: storedLandmarks });
        
        // Load user settings from IndexedDB
        const settings = await getUserSettings();
        dispatch({ type: 'UPDATE_USER_SETTINGS', payload: settings });
      } catch (error) {
        console.error('Error initializing app:', error);
      }
    };
    
    initializeApp();
    
    // Set up online/offline listeners
    const handleOnline = () => dispatch({ type: 'SET_OFFLINE_STATUS', payload: false });
    const handleOffline = () => dispatch({ type: 'SET_OFFLINE_STATUS', payload: true });
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  // Save settings when they change
  useEffect(() => {
    saveUserSettings(state.userSettings)
      .catch(error => console.error('Error saving settings:', error));
  }, [state.userSettings]);
  
  // Find nearby landmarks
  const findNearbyLandmarks = (threshold: number) => {
    if (!state.currentLocation) return;
    
    const nearby = state.landmarks.filter(landmark => {
      // Simple distance calculation (for demonstration purposes)
      const latDiff = state.currentLocation!.lat - landmark.coordinates.lat;
      const lngDiff = state.currentLocation!.lng - landmark.coordinates.lng;
      const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff);
      
      // Convert to approximate meters (very rough approximation)
      const distanceInMeters = distance * 111000;
      
      return distanceInMeters <= threshold;
    });
    
    dispatch({ type: 'SET_NEARBY_LANDMARKS', payload: nearby });
  };
  
  // Select a landmark
  const selectLandmark = (landmark: Landmark | null) => {
    dispatch({ type: 'SET_SELECTED_LANDMARK', payload: landmark });
  };
  
  // Update settings
  const updateSettings = (settings: Partial<UserSettings>) => {
    dispatch({ type: 'UPDATE_USER_SETTINGS', payload: settings });
  };
  
  // Create context value
  const contextValue: AppContextType = {
    state,
    dispatch,
    findNearbyLandmarks,
    selectLandmark,
    updateSettings
  };
  
  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the app context
export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  
  return context;
};