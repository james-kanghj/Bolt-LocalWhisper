// src/components/ZoomControls.tsx

import React from 'react'

interface ZoomControlsProps {
  zoom: number
  onZoomIn: () => void
  onZoomOut: () => void
  onReset?: () => void
  minZoom?: number
  maxZoom?: number
}

const ZoomControls: React.FC<ZoomControlsProps> = ({
  zoom,
  onZoomIn,
  onZoomOut,
  onReset,
  minZoom = 0.5,
  maxZoom = 2
}) => {
  const buttonStyle: React.CSSProperties = {
    width: '40px',
    height: '40px',
    backgroundColor: '#1e293b',
    border: '2px solid #334155',
    borderRadius: '0.5rem',
    color: '#fff',
    fontSize: '1.5rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s'
  }

  return (
    <div style={{
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      zIndex: 30
    }}>
      <button
        onClick={onZoomIn}
        disabled={zoom >= maxZoom}
        style={{
          ...buttonStyle,
          opacity: zoom >= maxZoom ? 0.5 : 1,
          cursor: zoom >= maxZoom ? 'not-allowed' : 'pointer'
        }}
        onMouseEnter={(e) => {
          if (zoom < maxZoom) {
            e.currentTarget.style.backgroundColor = '#334155'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
        }}
        aria-label="Zoom in"
      >
        +
      </button>
      
      <button
        onClick={onZoomOut}
        disabled={zoom <= minZoom}
        style={{
          ...buttonStyle,
          opacity: zoom <= minZoom ? 0.5 : 1,
          cursor: zoom <= minZoom ? 'not-allowed' : 'pointer'
        }}
        onMouseEnter={(e) => {
          if (zoom > minZoom) {
            e.currentTarget.style.backgroundColor = '#334155'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
        }}
        aria-label="Zoom out"
      >
        −
      </button>
      
      <div style={{
        width: '40px',
        height: '40px',
        backgroundColor: '#0f172a',
        border: '2px solid #334155',
        borderRadius: '0.5rem',
        color: '#64748b',
        fontSize: '0.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '600'
      }}>
        {Math.round(zoom * 100)}%
      </div>

      {onReset && (
        <button
          onClick={onReset}
          style={{
            ...buttonStyle,
            fontSize: '1rem'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#334155'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#1e293b'
          }}
          aria-label="Reset view"
          title="Reset view"
        >
          ⟲
        </button>
      )}
    </div>
  )
}

export default ZoomControls