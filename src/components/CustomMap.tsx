import React, { useRef, useState } from 'react'
import { Landmark, Location } from '../types'
import { useDrag } from '../hooks/useDrag'
import MapMarker from './MapMarker'
import ZoomControls from './ZoomControls'

interface CustomMapProps {
  landmarks: Landmark[]
  userLocation: Location | null
  distances: { [key: string]: number }
  selectedLandmark: Landmark | null
  onLandmarkSelect: (landmark: Landmark) => void
  onClose: () => void
}

const CustomMap: React.FC<CustomMapProps> = ({
  landmarks,
  userLocation,
  distances,
  selectedLandmark,
  onLandmarkSelect,
  onClose
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(1)
  const { position, isDragging, resetPosition } = useDrag({
    containerRef: mapContainerRef,
    initialPosition: { x: 0, y: 0 }
  })

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 0.2, 2))
  }

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 0.2, 0.5))
  }

  const handleReset = () => {
    setZoom(1)
    resetPosition()
  }

  // Calculate marker positions in a circle
  const getMarkerPosition = (index: number, total: number) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2
    const radius = 150
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius
    }
  }

  return (
    <div 
      ref={mapContainerRef}
      style={{ 
        flex: 1, 
        position: 'relative', 
        overflow: 'hidden', 
        backgroundColor: '#0f172a',
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
    >
      {/* Map Container with Transform */}
      <div style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
        transition: isDragging ? 'none' : 'transform 0.3s ease',
        transformOrigin: 'center center'
      }}>
        {/* Map Background */}
        <div style={{
          position: 'absolute',
          inset: '-50%',
          background: `
            radial-gradient(circle at 25% 25%, #1e293b 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, #1e293b 0%, transparent 50%),
            linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)
          `
        }}>
          {/* Grid Pattern */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }} />
          
          {/* Roads/Rivers simulation */}
          <svg style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.2 }}>
            <path d="M 0,50% Q 25%,45% 50%,50% T 100%,55%" stroke="#3b82f6" strokeWidth="3" fill="none" />
            <path d="M 25%,0 Q 30%,50% 25%,100%" stroke="#64748b" strokeWidth="2" fill="none" />
            <path d="M 75%,0 L 80%,100%" stroke="#64748b" strokeWidth="2" fill="none" />
          </svg>
        </div>
        
        {/* Seoul Text */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '4rem',
          fontWeight: '800',
          color: '#1e293b',
          userSelect: 'none',
          letterSpacing: '0.5rem',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          pointerEvents: 'none'
        }}>
          SEOUL
        </div>

        {/* Landmark Markers */}
        {landmarks.map((landmark, index) => (
          <MapMarker
            key={landmark.id}
            landmark={landmark}
            isSelected={selectedLandmark?.id === landmark.id}
            distance={distances[landmark.id]}
            position={getMarkerPosition(index, landmarks.length)}
            onClick={() => onLandmarkSelect(landmark)}
          />
        ))}

        {/* User Location */}
        {userLocation && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 20,
            pointerEvents: 'none'
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              backgroundColor: '#10b981',
              borderRadius: '50%',
              border: '3px solid #fff',
              boxShadow: '0 2px 8px rgba(16, 185, 129, 0.5)',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '-15px',
                left: '-15px',
                right: '-15px',
                bottom: '-15px',
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                borderRadius: '50%',
                animation: 'pulse 2s infinite'
              }} />
            </div>
            <div style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: '0.5rem',
              backgroundColor: '#10b981',
              color: '#fff',
              padding: '0.25rem 0.5rem',
              borderRadius: '0.25rem',
              fontSize: '0.75rem',
              fontWeight: '600',
              whiteSpace: 'nowrap'
            }}>
              내 위치
            </div>
          </div>
        )}
      </div>

      {/* Zoom Controls */}
      <ZoomControls
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onReset={handleReset}
      />

      {/* Selected Landmark Info */}
      {selectedLandmark && (
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          left: '1rem',
          right: '1rem',
          backgroundColor: '#1e293b',
          borderRadius: '1rem',
          padding: '1rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          border: '1px solid #334155',
          animation: 'slideIn 0.3s ease-out',
          zIndex: 50
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{selectedLandmark.emoji}</span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{selectedLandmark.name}</h3>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.75rem' }}>
                {selectedLandmark.description}
              </p>
              <button style={{
                backgroundColor: '#3b82f6',
                color: '#fff',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}>
                🎧 오디오 가이드 듣기
              </button>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onClose()
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#94a3b8',
                fontSize: '1.5rem',
                cursor: 'pointer',
                padding: '0.25rem'
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default CustomMap