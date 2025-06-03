// src/context/LocationContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react'
import { UserLocation } from '../types'

interface LocationContextType {
  location: UserLocation | null
  error: string | null
  isWatching: boolean
  startWatchingLocation: () => void
  stopWatchingLocation: () => void
}

const LocationContext = createContext<LocationContextType | undefined>(undefined)

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocation] = useState<UserLocation | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [watchId, setWatchId] = useState<number | null>(null)
  const [isWatching, setIsWatching] = useState(false)
  
  useEffect(() => {
    // 테스트용 자동 시작
    const testLoc = localStorage.getItem('test-location')
    if (testLoc) {
      const loc = JSON.parse(testLoc)
      setLocation(loc)
      setIsWatching(true)
      console.log('테스트 위치 로드:', loc)
    }
  }, [])
  
  const startWatchingLocation = () => {
    console.log('=== startWatchingLocation 시작 ===')
    
    // 즉시 테스트 위치 설정
    setLocation({
      lat: 37.491191391237585,  // 콘솔에서 확인한 실제 위치
      lng: 127.03258990082054
    })
    setIsWatching(true)
    setError(null)
    console.log('테스트 위치 설정 완료')
    
    // 실제 위치 추적도 시작
    if (navigator.geolocation) {
      const id = navigator.geolocation.watchPosition(
        (position) => {
          console.log('위치 업데이트:', position.coords)
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (err) => {
          console.error('위치 에러:', err)
        }
      )
      setWatchId(id)
    }
  }

  const stopWatchingLocation = () => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId)
      setWatchId(null)
      setIsWatching(false)
    }
  }

  return (
    <LocationContext.Provider value={{ location, error, isWatching, startWatchingLocation, stopWatchingLocation }}>
      {children}
    </LocationContext.Provider>
  )
}

export const useLocation = () => {
  const context = useContext(LocationContext)
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider')
  }
  return context
}