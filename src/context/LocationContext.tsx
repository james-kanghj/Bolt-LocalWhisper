// src/context/LocationContext.tsx
import React, { createContext, useContext, useState } from 'react'
import { UserLocation } from '../types'
import { GEOLOCATION_OPTIONS } from '../constants/map'
import logger from '../utils/logger'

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

  const startWatchingLocation = () => {
    logger.log('=== 위치 추적 시작 ===')

    if (!navigator.geolocation) {
      const errorMsg = '이 브라우저는 위치 서비스를 지원하지 않습니다.'
      setError(errorMsg)
      logger.error(errorMsg)
      return
    }

    setIsWatching(true)
    setError(null)

    // 위치 추적 시작
    const id = navigator.geolocation.watchPosition(
      (position) => {
        logger.log('위치 업데이트:', {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy
        })

        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          heading: position.coords.heading ?? undefined,
          speed: position.coords.speed ?? undefined,
          timestamp: position.timestamp
        })
        setError(null)
      },
      (err) => {
        logger.error('위치 추적 에러:', err)

        let errorMsg = '위치를 가져올 수 없습니다.'
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMsg = '위치 권한이 거부되었습니다. 브라우저 설정에서 위치 권한을 허용해주세요.'
            break
          case err.POSITION_UNAVAILABLE:
            errorMsg = '위치 정보를 사용할 수 없습니다.'
            break
          case err.TIMEOUT:
            errorMsg = '위치 요청 시간이 초과되었습니다.'
            break
        }

        setError(errorMsg)
        setIsWatching(false)
      },
      GEOLOCATION_OPTIONS
    )

    setWatchId(id)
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