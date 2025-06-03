import { Landmark, Location } from '../types'

// Google Places API Types
interface PlaceResult {
  place_id: string
  name: string
  geometry: {
    location: {
      lat: () => number
      lng: () => number
    }
  }
  types: string[]
  vicinity?: string
  rating?: number
  user_ratings_total?: number
}

// 카테고리별 이모지 매핑
const getCategoryEmoji = (types: string[]): string => {
  const typeEmojiMap: { [key: string]: string } = {
    'tourist_attraction': '🏛️',
    'museum': '🖼️',
    'park': '🌳',
    'temple': '🛕',
    'palace': '🏯',
    'church': '⛪',
    'mosque': '🕌',
    'synagogue': '🕍',
    'restaurant': '🍽️',
    'cafe': '☕',
    'shopping_mall': '🛍️',
    'store': '🏪',
    'subway_station': '🚇',
    'train_station': '🚉',
    'bus_station': '🚌',
    'stadium': '🏟️',
    'amusement_park': '🎡',
    'zoo': '🦁',
    'aquarium': '🐠'
  }

  for (const type of types) {
    if (typeEmojiMap[type]) {
      return typeEmojiMap[type]
    }
  }
  return '📍'
}

// 카테고리 한글 변환
const getCategoryName = (types: string[]): string => {
  const typeNameMap: { [key: string]: string } = {
    'tourist_attraction': '관광명소',
    'museum': '박물관',
    'park': '공원',
    'temple': '사찰',
    'palace': '궁궐',
    'church': '교회',
    'restaurant': '음식점',
    'cafe': '카페',
    'shopping_mall': '쇼핑몰',
    'subway_station': '지하철역'
  }

  for (const type of types) {
    if (typeNameMap[type]) {
      return typeNameMap[type]
    }
  }
  return '장소'
}

export class PlacesService {
  private map: google.maps.Map | null = null
  private service: google.maps.places.PlacesService | null = null

  // Google Maps 초기화
  async initializeGoogleMaps(apiKey: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (window.google && window.google.maps) {
        this.initializeService()
        resolve()
        return
      }

      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`
      script.async = true
      script.defer = true
      
      script.onload = () => {
        this.initializeService()
        resolve()
      }
      
      script.onerror = reject
      document.head.appendChild(script)
    })
  }

  private initializeService() {
    // Hidden div for map (required for PlacesService)
    const mapDiv = document.createElement('div')
    mapDiv.style.display = 'none'
    document.body.appendChild(mapDiv)
    
    this.map = new google.maps.Map(mapDiv, {
      center: { lat: 37.5665, lng: 126.9780 },
      zoom: 13
    })
    
    this.service = new google.maps.places.PlacesService(this.map)
  }

  // 주변 장소 검색
  async searchNearbyPlaces(
    location: Location,
    radius: number = 1000,
    types?: string[]
  ): Promise<Landmark[]> {
    if (!this.service) {
      throw new Error('Google Places Service not initialized')
    }

    return new Promise((resolve, reject) => {
      const request: google.maps.places.PlaceSearchRequest = {
        location: new google.maps.LatLng(location.lat, location.lng),
        radius,
        type: types ? types[0] : 'tourist_attraction'
      }

      this.service!.nearbySearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          const landmarks: Landmark[] = results.map((place) => ({
            id: place.place_id || '',
            name: place.name || '',
            lat: place.geometry?.location?.lat() || 0,
            lng: place.geometry?.location?.lng() || 0,
            description: place.vicinity || '',
            emoji: getCategoryEmoji(place.types || []),
            category: getCategoryName(place.types || []),
            rating: place.rating,
            userRatingsTotal: place.user_ratings_total
          }))
          
          resolve(landmarks)
        } else {
          reject(new Error(`Places search failed: ${status}`))
        }
      })
    })
  }

  // 장소 상세 정보 가져오기
  async getPlaceDetails(placeId: string): Promise<any> {
    if (!this.service) {
      throw new Error('Google Places Service not initialized')
    }

    return new Promise((resolve, reject) => {
      const request = {
        placeId,
        fields: [
          'name',
          'formatted_address',
          'formatted_phone_number',
          'opening_hours',
          'website',
          'rating',
          'reviews',
          'photos',
          'geometry'
        ]
      }

      this.service!.getDetails(request, (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && place) {
          resolve(place)
        } else {
          reject(new Error(`Place details failed: ${status}`))
        }
      })
    })
  }

  // 텍스트로 장소 검색
  async searchPlacesByText(query: string, location?: Location): Promise<Landmark[]> {
    if (!this.service) {
      throw new Error('Google Places Service not initialized')
    }

    return new Promise((resolve, reject) => {
      const request: google.maps.places.TextSearchRequest = {
        query,
        ...(location && {
          location: new google.maps.LatLng(location.lat, location.lng),
          radius: 5000
        })
      }

      this.service!.textSearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          const landmarks: Landmark[] = results.map((place) => ({
            id: place.place_id || '',
            name: place.name || '',
            lat: place.geometry?.location?.lat() || 0,
            lng: place.geometry?.location?.lng() || 0,
            description: place.formatted_address || '',
            emoji: getCategoryEmoji(place.types || []),
            category: getCategoryName(place.types || [])
          }))
          
          resolve(landmarks)
        } else {
          reject(new Error(`Text search failed: ${status}`))
        }
      })
    })
  }
}

// Singleton instance
export const placesService = new PlacesService()