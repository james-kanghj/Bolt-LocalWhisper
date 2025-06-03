import { useEffect, useRef, useState } from 'react'
import { Loader } from '@googlemaps/js-api-loader'
import { Place } from '../types'
import { useLocation } from '../contexts/LocationContext'

interface MapViewProps {
  landmarks: Place[]
  onPlaceSelect: (place: Place) => void
  onProximityAlert: (place: Place) => void
}

const MapView: React.FC<MapViewProps> = ({ landmarks, onPlaceSelect, onProximityAlert }) => {
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const [markers, setMarkers] = useState<google.maps.Marker[]>([])
  const [userMarker, setUserMarker] = useState<google.maps.Marker | null>(null)
  const { userLocation, checkProximity, proximityStatuses } = useLocation()

  // Initialize Google Maps
  useEffect(() => {
    const loader = new Loader({
      apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
      version: 'weekly',
      libraries: ['places']
    })

    loader.load().then(() => {
      if (!mapRef.current) return

      const mapInstance = new google.maps.Map(mapRef.current, {
        center: { lat: 37.5665, lng: 126.9780 }, // Seoul city center
        zoom: 14,
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          }
        ]
      })

      setMap(mapInstance)
    })
  }, [])

  // Update user location marker
  useEffect(() => {
    if (!map || !userLocation) return

    if (userMarker) {
      userMarker.setPosition({ lat: userLocation.lat, lng: userLocation.lng })
    } else {
      const marker = new google.maps.Marker({
        position: { lat: userLocation.lat, lng: userLocation.lng },
        map,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: '#3B82F6',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 3
        },
        zIndex: 999
      })
      setUserMarker(marker)
    }

    // Center map on user location (first time only)
    if (!userMarker) {
      map.setCenter({ lat: userLocation.lat, lng: userLocation.lng })
    }
  }, [map, userLocation, userMarker])

  // Add landmark markers
  useEffect(() => {
    if (!map) return

    // Clear existing markers
    markers.forEach(marker => marker.setMap(null))

    // Create new markers
    const newMarkers = landmarks.map(place => {
      const marker = new google.maps.Marker({
        position: { lat: place.lat, lng: place.lng },
        map,
        title: place.name,
        icon: {
          path: 'M12 0C5.4 0 0 5.4 0 12C0 21 12 36 12 36S24 21 24 12C24 5.4 18.6 0 12 0Z',
          fillColor: getMarkerColor(place.category),
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 2,
          scale: 1.5,
          anchor: new google.maps.Point(12, 36)
        }
      })

      marker.addListener('click', () => {
        onPlaceSelect(place)
      })

      return marker
    })

    setMarkers(newMarkers)
  }, [map, landmarks])

  // Check proximity and trigger alerts
  useEffect(() => {
    if (!userLocation) return

    checkProximity(landmarks)

    // Find places that just entered proximity
    proximityStatuses.forEach((status, placeId) => {
      if (status.isNear && !status.hasAlerted) {
        const place = landmarks.find(p => p.id === placeId)
        if (place) {
          onProximityAlert(place)
        }
      }
    })
  }, [userLocation, landmarks, checkProximity, proximityStatuses, onProximityAlert])

  const getMarkerColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      '궁궐': '#EF4444',
      '랜드마크': '#8B5CF6',
      '종교건축': '#10B981',
      '박물관': '#F59E0B',
      '시장': '#3B82F6'
    }
    return colors[category] || '#6B7280'
  }

  return (
    <div className="relative h-full w-full">
      {/* Search Bar */}
      <div className="absolute top-4 left-4 right-4 z-10">
        <div className="bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="어디로 가시나요?"
            className="flex-1 outline-none text-gray-700"
          />
        </div>
      </div>

      {/* Map Container */}
      <div ref={mapRef} className="h-full w-full" />

      {/* Location Permission Request */}
      {!userLocation && (
        <div className="absolute bottom-24 left-4 right-4 bg-white rounded-xl shadow-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">위치 권한 필요</h3>
          <p className="text-sm text-gray-600 mb-3">
            근처 랜드마크를 찾고 음성 가이드를 제공하기 위해 위치 권한이 필요합니다.
          </p>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium">
            위치 권한 허용
          </button>
        </div>
      )}
    </div>
  )
}

export default MapView