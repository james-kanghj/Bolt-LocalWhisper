import React from 'react'
import { Landmark } from '../types'
import { formatDistance } from '../utils/formatters'

interface MapMarkerProps {
  landmark: Landmark
  isSelected: boolean
  distance?: number
  position: { x: number; y: number }
  onClick: () => void
}

const MapMarker: React.FC<MapMarkerProps> = ({
  landmark,
  isSelected,
  distance,
  position,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
        cursor: 'pointer',
        transition: 'all 0.3s',
        zIndex: isSelected ? 10 : 1
      }}
    >
      {/* Pin */}
      <div style={{
        width: '40px',
        height: '40px',
        backgroundColor: isSelected ? '#10b981' : '#3b82f6',
        borderRadius: '50% 50% 50% 0',
        transform: 'rotate(-45deg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
        border: '3px solid #fff',
        transition: 'all 0.3s'
      }}>
        <span style={{
          transform: 'rotate(45deg)',
          fontSize: '1.5rem'
        }}>
          {landmark.emoji}
        </span>
      </div>
      
      {/* Name Label */}
      <div style={{
        position: 'absolute',
        top: '100%',
        left: '50%',
        transform: 'translateX(-50%)',
        marginTop: '0.5rem',
        backgroundColor: '#0f172a',
        color: '#fff',
        padding: '0.25rem 0.75rem',
        borderRadius: '0.5rem',
        fontSize: '0.875rem',
        fontWeight: '600',
        whiteSpace: 'nowrap',
        boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
        border: '1px solid #1e293b'
      }}>
        {landmark.name}
        {distance !== undefined && (
          <span style={{ marginLeft: '0.5rem', opacity: 0.8 }}>
            {formatDistance(distance)}
          </span>
        )}
      </div>
    </div>
  )
}

export default MapMarker