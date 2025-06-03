import { useState, useEffect, useCallback } from 'react';
import { watchPosition, clearWatch, calculateDistance } from '../utils/geolocation';
import type { Landmark } from '../types';

interface LocationHookResult {
  currentLocation: { lat: number; lng: number } | null;
  error: string | null;
  getNearbyLandmarks: (landmarks: Landmark[], threshold: number) => Landmark[];
  distanceToLandmark: (landmark: Landmark) => number | null;
}

export const useLocation = (): LocationHookResult => {
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    let watchId: number;
    
    // Set up the position watcher
    watchId = watchPosition(
      (position) => {
        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setError(null);
      },
      (err) => {
        let errorMessage: string;
        
        switch (err.code) {
          case 1:
            errorMessage = 'Permission denied. Please enable location services.';
            break;
          case 2:
            errorMessage = 'Position unavailable. Please try again later.';
            break;
          case 3:
            errorMessage = 'Location request timed out. Please try again.';
            break;
          default:
            errorMessage = 'An unknown error occurred.';
        }
        
        setError(errorMessage);
      }
    );
    
    // Clean up
    return () => {
      clearWatch(watchId);
    };
  }, []);
  
  // Get landmarks within a threshold distance
  const getNearbyLandmarks = useCallback((landmarks: Landmark[], threshold: number): Landmark[] => {
    if (!currentLocation) return [];
    
    return landmarks.filter(landmark => {
      const distance = calculateDistance(
        currentLocation.lat,
        currentLocation.lng,
        landmark.coordinates.lat,
        landmark.coordinates.lng
      );
      
      return distance <= threshold;
    });
  }, [currentLocation]);
  
  // Calculate distance to a specific landmark
  const distanceToLandmark = useCallback((landmark: Landmark): number | null => {
    if (!currentLocation) return null;
    
    return calculateDistance(
      currentLocation.lat,
      currentLocation.lng,
      landmark.coordinates.lat,
      landmark.coordinates.lng
    );
  }, [currentLocation]);
  
  return {
    currentLocation,
    error,
    getNearbyLandmarks,
    distanceToLandmark
  };
};