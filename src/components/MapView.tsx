// src/components/Map/MapView.tsx

import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Landmark } from '../types'
import { useEffect } from 'react';
import { Navigation } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  landmarks: Landmark[]
  userLocation: { lat: number; lng: number } | null
  selectedLandmark: Landmark | null
  onLandmarkSelect: (landmark: Landmark | null) => void
  distances?: { [key: string]: number }
}

// Map controller component
function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center);
  }, [center, map]);
  
  return null;
}

const categoryColors = {
  '궁궐': '#EF4444',
  '랜드마크': '#8B5CF6',
  '종교건축': '#10B981',
  '시장': '#3B82F6',
  '문화재': '#F59E0B',
  '관광지': '#EC4899',
  '쇼핑': '#6366F1',
  '자연': '#84CC16',
  '공원': '#22C55E'
}

export default function MapView({ landmarks, userLocation, selectedLandmark, onLandmarkSelect }: MapViewProps) {
  const defaultCenter: [number, number] = [37.5665, 126.9780]; // Seoul center
  const center: [number, number] = userLocation 
    ? [userLocation.lat, userLocation.lng] 
    : defaultCenter;

  // Create custom icons for landmarks
  const createCustomIcon = (color: string, emoji: string) => {
    return new Icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(`
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 0C12 0 6 6 6 14C6 24 20 40 20 40S34 24 34 14C34 6 28 0 20 0Z" fill="${color}"/>
          <circle cx="20" cy="14" r="8" fill="white"/>
          <text x="20" y="18" text-anchor="middle" font-size="14">${emoji}</text>
        </svg>
      `)}`,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40]
    });
  };

  // User location icon
  const userIcon = new Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(`
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10" cy="10" r="8" fill="#3B82F6"/>
        <circle cx="10" cy="10" r="5" fill="white"/>
      </svg>
    `)}`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  return (
    <div className="relative h-full w-full">
      {/* Search Bar */}
      <div className="absolute top-4 left-4 right-4 z-[1000]">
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

      <MapContainer
        center={center}
        zoom={14}
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapController center={center} />

        {/* User location marker */}
        {userLocation && (
          <>
            <Circle
              center={[userLocation.lat, userLocation.lng]}
              radius={100}
              fillColor="#3B82F6"
              fillOpacity={0.1}
              stroke={false}
            />
            <Marker
              position={[userLocation.lat, userLocation.lng]}
              icon={userIcon}
            >
              <Popup>현재 위치</Popup>
            </Marker>
          </>
        )}

        {/* Landmark markers */}
        {landmarks.map(landmark => (
          <Marker
            key={landmark.id}
            position={[landmark.lat, landmark.lng]}
            icon={createCustomIcon(
              categoryColors[landmark.category as keyof typeof categoryColors] || '#6B7280',
              landmark.emoji
            )}
            eventHandlers={{
              click: () => onLandmarkSelect(landmark)
            }}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold text-lg">{landmark.name}</h3>
                <p className="text-sm text-gray-600">{landmark.nameEn}</p>
                <p className="text-xs text-gray-500 mt-1">{landmark.category}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Location Button */}
      <button
        className="absolute bottom-24 right-4 bg-white rounded-full p-3 shadow-lg z-[1000]"
        onClick={() => {
          if (userLocation) {
            const map = document.querySelector('.leaflet-container') as any;
            if (map && map._leaflet_map) {
              map._leaflet_map.setView([userLocation.lat, userLocation.lng], 16);
            }
          }
        }}
      >
        <Navigation className="w-5 h-5 text-gray-700" />
      </button>

      {/* Selected Landmark Info */}
      {selectedLandmark && (
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-lg p-4 z-[1000]">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold">{selectedLandmark.name}</h3>
              <p className="text-gray-600">{selectedLandmark.nameEn}</p>
              <p className="text-sm text-gray-500 mt-1">{selectedLandmark.description}</p>
            </div>
            <button
              onClick={() => onLandmarkSelect(null)}
              className="p-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}