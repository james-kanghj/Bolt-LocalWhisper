// src/hooks/useRealPlaces.ts

import { useState, useEffect, useCallback } from 'react'
import { Landmark, Location } from '../types'
import { placesService } from '../services/placesService'
import { KoreaTourAPIService } from '../services/publicDataService'

interface UseRealPlacesOptions {
  service: 'google' | 'tour' | 'seoul'
  apiKey: string
  radius?: number
  types?: string[]
  autoLoad?: boolean
}

interface UseRealPlacesReturn {
  landmarks: Landmark[]
  isLoading: boolean
  error: string | null
  searchNearby: (location: Location) => Promise<void>
  searchByKeyword: (keyword: string) => Promise<void>
  refresh: () => void
}

export const useRealPlaces = ({
  service,
  apiKey,
  radius = 1000,
  types = ['tourist_attraction'],
  autoLoad = true
}: UseRealPlacesOptions): UseRealPlacesReturn => {
  const [landmarks, setLandmarks] = useState<Landmark[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [userLocation, setUserLocation] = useState<Location | null>(null)

  // Initialize service
  useEffect(() => {
    const initService = async () => {
      try {
        if (service === 'google') {
          await placesService.initializeGoogleMaps(apiKey)
        }
      } catch (err) {
        setError('서비스 초기화 실패')
        console.error(err)
      }
    }

    initService()
  }, [service, apiKey])

  // Get user location
  useEffect(() => {
    if ('geolocation' in navigator && autoLoad) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (err) => {
          console.error('Location error:', err)
        }
      )
    }
  }, [autoLoad])

  // Search nearby places
  const searchNearby = useCallback(async (location: Location) => {
    setIsLoading(true)
    setError(null)

    try {
      let results: Landmark[] = []

      switch (service) {
        case 'google':
          results = await placesService.searchNearbyPlaces(location, radius, types)
          break
        
        case 'tour':
          const tourService = new KoreaTourAPIService(apiKey)
          results = await tourService.searchNearbyAttractions(
            location.lat,
            location.lng,
            radius
          )
          break
        
        case 'seoul':
          // Seoul Open API implementation
          // For demo, return sample data
          results = getSampleSeoulLandmarks()
          break
      }

      setLandmarks(results)
    } catch (err) {
      setError(err instanceof Error ? err.message : '검색 중 오류 발생')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }, [service, apiKey, radius, types])

  // Search by keyword
  const searchByKeyword = useCallback(async (keyword: string) => {
    setIsLoading(true)
    setError(null)

    try {
      let results: Landmark[] = []

      switch (service) {
        case 'google':
          results = await placesService.searchPlacesByText(keyword, userLocation || undefined)
          break
        
        case 'tour':
          const tourService = new KoreaTourAPIService(apiKey)
          results = await tourService.searchByKeyword(keyword)
          break
        
        default:
          results = []
      }

      setLandmarks(results)
    } catch (err) {
      setError(err instanceof Error ? err.message : '검색 중 오류 발생')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }, [service, apiKey, userLocation])

  // Auto-load nearby places when user location is available
  useEffect(() => {
    if (userLocation && autoLoad) {
      searchNearby(userLocation)
    }
  }, [userLocation, autoLoad, searchNearby])

  // Refresh function
  const refresh = useCallback(() => {
    if (userLocation) {
      searchNearby(userLocation)
    }
  }, [userLocation, searchNearby])

  return {
    landmarks,
    isLoading,
    error,
    searchNearby,
    searchByKeyword,
    refresh
  }
}

// Sample data for demo
function getSampleSeoulLandmarks(): Landmark[] {
  return [
    {
      id: 'seoul-1',
      name: '광화문',
      nameEn: 'Gwanghwamun',
      lat: 37.5759,
      lng: 126.9769,
      description: '경복궁의 정문으로 조선시대 궁궐 건축의 대표작',
      emoji: '🏰',
      category: '문화재'
    },
    {
      id: 'seoul-2',
      name: '청계천',
      nameEn: 'Cheonggyecheon',
      lat: 37.5687,
      lng: 126.9789,
      description: '서울 도심을 흐르는 복원된 하천',
      emoji: '🌊',
      category: '관광지'
    },
    {
      id: 'seoul-3',
      name: '인사동',
      nameEn: 'Insadong',
      lat: 37.5732,
      lng: 126.9874,
      description: '전통 문화와 예술의 거리',
      emoji: '🎨',
      category: '쇼핑'
    },
    {
      id: 'seoul-4',
      name: '북한산',
      nameEn: 'Bukhansan',
      lat: 37.6589,
      lng: 126.9770,
      description: '서울의 진산으로 등산 명소',
      emoji: '⛰️',
      category: '자연'
    },
    {
      id: 'seoul-5',
      name: '한강공원',
      nameEn: 'Hangang Park',
      lat: 37.5293,
      lng: 126.9331,
      description: '시민들의 휴식 공간',
      emoji: '🏞️',
      category: '공원'
    }
  ]
}