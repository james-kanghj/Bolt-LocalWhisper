// src/hooks/useProximity.ts

import { useState, useCallback } from 'react'
import { Landmark } from '../types'
import { calculateDistance } from '../utils/geolocation'

interface ProximityResult {
  nearbyPlace: Landmark | null
  distances: { [key: string]: number }
  checkProximity: (landmarks: Landmark[], userLocation: { lat: number; lng: number }) => void
}

export const useProximity = (threshold: number = 100): ProximityResult => {
  const [nearbyPlace, setNearbyPlace] = useState<Landmark | null>(null)
  const [distances, setDistances] = useState<{ [key: string]: number }>({})

  const checkProximity = useCallback((landmarks: Landmark[], userLocation: { lat: number; lng: number }) => {
    const newDistances: { [key: string]: number } = {}
    let closestPlace: Landmark | null = null
    let minDistance = threshold

    landmarks.forEach(landmark => {
      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        landmark.lat,
        landmark.lng
      )
      
      newDistances[landmark.id] = distance

      if (distance <= minDistance) {
        minDistance = distance
        closestPlace = landmark
      }
    })

    setDistances(newDistances)
    setNearbyPlace(closestPlace)
  }, [threshold])

  return {
    nearbyPlace,
    distances,
    checkProximity
  }
}