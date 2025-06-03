import { useState, useEffect, useCallback } from 'react'
import { Location, Landmark } from '../types'
import { getDistance } from '../utils/distance'

interface UseProximityReturn {
  nearbyPlace: Landmark | null
  distances: { [key: string]: number }
  checkProximity: (landmarks: Landmark[], location: Location) => void
}

const PROXIMITY_THRESHOLD = 100 // meters

export const useProximity = (): UseProximityReturn => {
  const [nearbyPlace, setNearbyPlace] = useState<Landmark | null>(null)
  const [distances, setDistances] = useState<{ [key: string]: number }>({})
  const [alertedPlaces, setAlertedPlaces] = useState<Set<string>>(new Set())

  const checkProximity = useCallback((landmarks: Landmark[], location: Location) => {
    let foundNearby = false
    const newDistances: { [key: string]: number } = {}
    
    landmarks.forEach(landmark => {
      const distance = getDistance(
        location.lat,
        location.lng,
        landmark.lat,
        landmark.lng
      )

      newDistances[landmark.id] = Math.round(distance)

      // Check if within proximity threshold and not already alerted
      if (distance < PROXIMITY_THRESHOLD && !foundNearby && !alertedPlaces.has(landmark.id)) {
        setNearbyPlace(landmark)
        foundNearby = true
        
        // Add to alerted places
        setAlertedPlaces(prev => new Set(prev).add(landmark.id))
        
        // Vibrate if supported
        if ('vibrate' in navigator) {
          navigator.vibrate(200)
        }
        
        // Clear alert after 5 seconds
        setTimeout(() => {
          setNearbyPlace(null)
        }, 5000)
      }
      
      // Reset alerted status if user moves away
      if (distance > PROXIMITY_THRESHOLD * 2 && alertedPlaces.has(landmark.id)) {
        setAlertedPlaces(prev => {
          const newSet = new Set(prev)
          newSet.delete(landmark.id)
          return newSet
        })
      }
    })

    setDistances(newDistances)

    if (!foundNearby) {
      setNearbyPlace(null)
    }
  }, [alertedPlaces])

  return {
    nearbyPlace,
    distances,
    checkProximity
  }
}