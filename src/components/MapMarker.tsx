// src/components/MapMarker.tsx

import { Landmark } from '../types'

interface MapMarkerProps {
  landmark: Landmark
  isSelected: boolean
  onClick: () => void
}

export default function MapMarker({ landmark, isSelected, onClick }: MapMarkerProps) {
  return (
    <div
      className={`absolute transform -translate-x-1/2 -translate-y-full cursor-pointer transition-transform ${
        isSelected ? 'scale-125 z-20' : 'hover:scale-110 z-10'
      }`}
      onClick={onClick}
    >
      <div className="relative">
        {/* Marker Pin */}
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          <path
            d="M20 0C12 0 6 6 6 14C6 24 20 40 20 40S34 24 34 14C34 6 28 0 20 0Z"
            fill={isSelected ? '#3B82F6' : '#EF4444'}
          />
          <circle cx="20" cy="14" r="8" fill="white" />
        </svg>
        
        {/* Emoji Icon */}
        <div className="absolute inset-0 flex items-start justify-center pt-1.5">
          <span className="text-lg">{landmark.emoji}</span>
        </div>
      </div>
      
      {/* Label (shown when selected) */}
      {isSelected && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap">
          {landmark.name}
        </div>
      )}
    </div>
  )
}