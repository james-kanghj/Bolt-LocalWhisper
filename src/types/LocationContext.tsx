import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { UserLocation, Place, ProximityStatus } from '../types'

interface LocationContextType {
  userLocation: UserLocation | null
  isTracking: boolean
  proximityStatuses: Map<string, ProximityStatus>
  startTracking: () => void
  stopTracking: () => void
  checkProximity: (places: Place[]) => void
  getDistance: (lat1: number, lng1: number, lat2: number, lng2: number) => number
}

const LocationContext = createContext<LocationContextType | undefined>(undefined)

export const useLocation = () => {
  const context = useContext(LocationContext)
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider')
  }
  return context
}

interface LocationProviderProps {
  children: React.ReactNode
}

export const LocationProvider: React.FC<LocationProviderProps> = ({ children }) => {
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null)
  const [isTracking, setIsTracking] = useState(false)
  const [watchId, setWatchId] = useState<number | null>(null)
  const [proximityStatuses, setProximityStatuses] = useState<Map<string, ProximityStatus>>(new Map())

  // Haversine formula to calculate distance between two coordinates
  const getDistance = useCallback((lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371e3 // Earth's radius in meters
    const φ1 = lat1 * Math.PI / 180
    const φ2 = lat2 * Math.PI / 180
    const Δφ = (lat2 - lat1) * Math.PI / 180
    const Δλ = (lng2 - lng1) * Math.PI / 180

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

    return R * c // Distance in meters
  }, [])

  const checkProximity = useCallback((places: Place[]) => {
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
      const isNear = distance <= place.radius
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

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      console.error('Geolocation is not supported')
      return
    }

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0
    }

    const id = navigator.geolocation.watchPosition(
      (position) => {
        const newLocation: UserLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp
        }
        setUserLocation(newLocation)
      },
      (error) => {
        console.error('Error getting location:', error)
      },
      options
    )

    setWatchId(id)
    setIsTracking(true)
  }, [])

  const stopTracking = useCallback(() => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId)
      setWatchId(null)
      setIsTracking(false)
    }
  }, [watchId])

  // Auto-start tracking on mount
  useEffect(() => {
    startTracking()
    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId)
      }
    }
  }, [])

  const value: LocationContextType = {
    userLocation,
    isTracking,
    proximityStatuses,
    startTracking,
    stopTracking,
    checkProximity,
    getDistance
  }

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  )
}