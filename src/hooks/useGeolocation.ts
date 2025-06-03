import { useState, useEffect, useCallback } from 'react'
import { Location } from '../types'

interface UseGeolocationReturn {
  location: Location | null
  error: string
  isLoading: boolean
  requestPermission: () => void
}

export const useGeolocation = (): UseGeolocationReturn => {
  const [location, setLocation] = useState<Location | null>(null)
  const [error, setError] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [watchId, setWatchId] = useState<number | null>(null)

  const handleSuccess = useCallback((position: GeolocationPosition) => {
    setLocation({
      lat: position.coords.latitude,
      lng: position.coords.longitude
    })
    setError('')
    setIsLoading(false)
  }, [])

  const handleError = useCallback((error: GeolocationPositionError) => {
    let errorMessage = '위치를 가져올 수 없습니다'
    
    switch (error.code) {
      case error.PERMISSION_DENIED:
        errorMessage = '위치 권한을 허용해주세요'
        break
      case error.POSITION_UNAVAILABLE:
        errorMessage = '위치 정보를 사용할 수 없습니다'
        break
      case error.TIMEOUT:
        errorMessage = '위치 요청 시간이 초과되었습니다'
        break
    }
    
    setError(errorMessage)
    setIsLoading(false)
  }, [])

  const startWatching = useCallback(() => {
    if (!navigator.geolocation) {
      setError('이 브라우저는 위치 서비스를 지원하지 않습니다')
      setIsLoading(false)
      return
    }

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0
    }

    const id = navigator.geolocation.watchPosition(
      handleSuccess,
      handleError,
      options
    )

    setWatchId(id)
  }, [handleSuccess, handleError])

  const requestPermission = useCallback(() => {
    setIsLoading(true)
    setError('')
    startWatching()
  }, [startWatching])

  useEffect(() => {
    startWatching()

    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId)
      }
    }
  }, [])

  return {
    location,
    error,
    isLoading,
    requestPermission
  }
}