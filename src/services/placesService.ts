// src/services/placesService.ts

import { Landmark, Location } from '../types'

export const placesService = {
  async initializeGoogleMaps(apiKey: string): Promise<void> {
    // Google Maps API 초기화 로직
    console.log('Initializing Google Maps with API key:', apiKey)
  },

  async searchNearbyPlaces(
    location: Location,
    radius: number,
    types: string[]
  ): Promise<Landmark[]> {
    // Google Places API를 사용한 주변 장소 검색
    console.log('Searching nearby places:', { location, radius, types })
    return []
  },

  async searchPlacesByText(
    query: string,
    location?: Location
  ): Promise<Landmark[]> {
    // 텍스트 기반 장소 검색
    console.log('Searching places by text:', { query, location })
    return []
  }
}