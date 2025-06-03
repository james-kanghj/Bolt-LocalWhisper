import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import { Icon } from 'leaflet';
import { useAppContext } from '../../context/AppContext';
import 'leaflet/dist/leaflet.css';
import { Map, Navigation } from 'lucide-react';

// Fix Leaflet icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// Create custom icons for user and landmarks
const userIcon = new Icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Different colors for landmark categories
const categoryColors = {
  historical: '#F59E0B', // amber-500
  natural: '#10B981',    // emerald-500
  cultural: '#8B5CF6',   // violet-500
  architectural: '#3B82F6' // blue-500
};

// Component to handle map center and zoom
const MapController: React.FC<{
  center: [number, number] | null;
  selectedLandmark: any | null;
}> = ({ center, selectedLandmark }) => {
  const map = useMap();
  
  useEffect(() => {
    if (selectedLandmark) {
      map.flyTo(
        [selectedLandmark.coordinates.lat, selectedLandmark.coordinates.lng],
        16,
        { duration: 1.5 }
      );
    } else if (center) {
      map.flyTo(center, 14, { duration: 1.5 });
    }
  }, [map, center, selectedLandmark]);
  
  return null;
};

const MapView: React.FC = () => {
  const { state, selectLandmark } = useAppContext();
  const { currentLocation, landmarks, selectedLandmark, userSettings } = state;
  const [mapCenter, setMapCenter] = useState<[number, number] | null>(null);
  
  // Set initial map center to current location or default
  useEffect(() => {
    if (currentLocation) {
      setMapCenter([currentLocation.lat, currentLocation.lng]);
    } else {
      // Default to Paris coordinates
      setMapCenter([48.8566, 2.3522]);
    }
  }, [currentLocation]);
  
  // Recenter map when clicking the button
  const handleRecenter = () => {
    if (currentLocation) {
      setMapCenter([currentLocation.lat, currentLocation.lng]);
    }
  };
  
  // If map center is not set yet, show loading
  if (!mapCenter) {
    return (
      <div className={`flex items-center justify-center h-full ${
        userSettings.darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'
      }`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500 mx-auto"></div>
          <p className="mt-4">Loading map...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="relative h-full">
      <MapContainer
        center={mapCenter}
        zoom={14}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapController 
          center={currentLocation ? [currentLocation.lat, currentLocation.lng] : null}
          selectedLandmark={selectedLandmark}
        />
        
        {/* User location marker */}
        {currentLocation && (
          <>
            <Marker 
              position={[currentLocation.lat, currentLocation.lng]}
              icon={userIcon}
            >
              <Popup>You are here</Popup>
            </Marker>
            
            {/* User location accuracy circle */}
            <Circle
              center={[currentLocation.lat, currentLocation.lng]}
              radius={100} // Approximate accuracy radius
              pathOptions={{ 
                color: '#0D9488', 
                fillColor: '#0D9488', 
                fillOpacity: 0.2 
              }}
            />
          </>
        )}
        
        {/* Landmark markers */}
        {landmarks.map(landmark => (
          <Marker
            key={landmark.id}
            position={[landmark.coordinates.lat, landmark.coordinates.lng]}
            icon={new Icon({
              iconUrl: icon,
              shadowUrl: iconShadow,
              iconSize: [25, 41],
              iconAnchor: [12, 41],
              popupAnchor: [1, -34],
              // Not setting className here as it's not supported in the Icon constructor
            })}
            eventHandlers={{
              click: () => {
                selectLandmark(landmark);
              }
            }}
          >
            <Popup>
              <div className="text-center">
                <h3 className="font-bold">{landmark.name}</h3>
                <p className="text-sm text-gray-600">Click for details</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {/* Map controls */}
      <div className="absolute bottom-20 right-4 z-[1000] flex flex-col space-y-2">
        <button
          onClick={handleRecenter}
          className={`p-3 rounded-full shadow-lg ${
            userSettings.darkMode 
              ? 'bg-gray-800 text-white hover:bg-gray-700' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          } transition-colors`}
          aria-label="Center map on my location"
        >
          <Navigation size={20} />
        </button>
      </div>
    </div>
  );
};

export default MapView;