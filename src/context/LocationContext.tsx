// src/context/LocationContext.tsx

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { UserLocation, Landmark, ProximityStatus } from '../types'

interface LocationContextType {
  userLocation: UserLocation | null
  isTracking: boolean
  watchingLocation: boolean
  error: string | null
  proximityStatuses: Map<string, ProximityStatus>
  startWatchingLocation: () => void
  stopWatchingLocation: () => void
  startTracking: () => void
  stopTracking: () => void
  getDistance: (lat1: number, lng1: number, lat2: number, lng2: number) => number
  checkProximity: (places: Landmark[]) => void
}

const LocationContext = createContext<LocationContextType | null>(null)

export const useLocation = () => {
  const context = useContext(LocationContext)
  if (!context) {
    throw new Error('useLocation must be used within LocationProvider')
  }
  return context
}

// Haversine formula to calculate distance between two coordinates
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371e3 // Earth's radius in meters
  const φ1 = lat1 * Math.PI / 180
  const φ2 = lat2 * Math.PI / 180
  const Δφ = (lat2 - lat1) * Math.PI / 180
  const Δλ = (lon2 - lon1) * Math.PI / 180

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))

  return R * c // Distance in meters
}

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null)
  const [watchingLocation, setWatchingLocation] = useState(false)
  const [isTracking, setIsTracking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [watchId, setWatchId] = useState<number | null>(null)
  const [proximityStatuses, setProximityStatuses] = useState<Map<string, ProximityStatus>>(new Map())

  const getDistance = useCallback((lat1: number, lng1: number, lat2: number, lng2: number): number => {
    return calculateDistance(lat1, lng1, lat2, lng2)
  }, [])

  const checkProximity = useCallback((places: Landmark[]) => {
    if (!userLocation) return

    const newStatuses = new Map<string, ProximityStatus>()

    places.forEach(place => {
      const distance = getDistance(
        userLocation.lat,
        userLocation.lng,
        place.lat,
        place.lng
      )

      const prevStatus = proximityStatuses.get(place.id)
      const isNear = distance <= (place.radius || 100)
      const hasAlerted = prevStatus?.hasAlerted || false

      newStatuses.set(place.id, {
        placeId: place.id,
        distance,
        isNear,
        hasAlerted: hasAlerted || (isNear && !prevStatus?.isNear)
      })
    })

    setProximityStatuses(newStatuses)
  }, [userLocation, proximityStatuses, getDistance])

  const startWatchingLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser')
      return
    }

    setWatchingLocation(true)
    setIsTracking(true)
    setError(null)

    const id = navigator.geolocation.watchPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          heading: position.coords.heading || undefined,
          speed: position.coords.speed || undefined
        })
        setError(null)
      },
      (error) => {
        setError(error.message)
        setWatchingLocation(false)
        setIsTracking(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    )

    setWatchId(id)
  }, [])

  const stopWatchingLocation = useCallback(() => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId)
      setWatchId(null)
    }
    setWatchingLocation(false)
    setIsTracking(false)
  }, [watchId])

  // Alias methods for compatibility
  const startTracking = startWatchingLocation
  const stopTracking = stopWatchingLocation

  // Auto-start location watching on mount
  useEffect(() => {
    startWatchingLocation()
    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId)
      }
    }
  }, [])

  return (
    <LocationContext.Provider value={{
      userLocation,
      isTracking,
      watchingLocation,
      error,
      proximityStatuses,
      startWatchingLocation,
      stopWatchingLocation,
      startTracking,
      stopTracking,
      getDistance,
      checkProximity
    }}>
      {children}
    </LocationContext.Provider>
  )
}