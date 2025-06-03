import React from 'react'
import { Landmark, Location } from '../types'
import { formatDistance } from '../utils/formatters'

interface ListProps {
  landmarks: Landmark[]
  userLocation: Location | null
  distances: { [key: string]: number }
  nearbyPlace: Landmark | null
  onLandmarkSelect: (landmark: Landmark) => void
}

const List: React.FC<ListProps> = ({
  landmarks,
  userLocation,
  distances,
  nearbyPlace,
  onLandmarkSelect
}) => {
  return (
    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
      {/* Nearby Alert */}
      {nearbyPlace && (
        <div style={{ 
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          borderRadius: '1rem',
          padding: '1.5rem',
          marginBottom: '1rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          animation: 'slideIn 0.5s ease-out'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ fontSize: '3rem' }}>{nearbyPlace.emoji}</div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.25rem' }}>
                {nearbyPlace.name}이 가까워요!
              </h3>
              <p style={{ opacity: 0.9, fontSize: '0.875rem' }}>100m 이내에 있습니다</p>
            </div>
          </div>
          <button style={{
            width: '100%',
            backgroundColor: '#fff',
            color: '#059669',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.75rem',
            border: 'none',
            fontWeight: '600',
            fontSize: '1rem',
            cursor: 'pointer'
          }}>
            <span>🎧</span> 오디오 가이드 시작
          </button>
        </div>
      )}

      {/* Landmarks List */}
      <div style={{ 
        backgroundColor: '#1e293b',
        borderRadius: '1rem',
        padding: '1.5rem',
        border: '1px solid #334155'
      }}>
        <h2 style={{ 
          fontSize: '1.25rem', 
          fontWeight: '600', 
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span>🏛️</span> 서울 주요 명소
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {landmarks.map(landmark => (
            <div 
              key={landmark.id} 
              style={{ 
                backgroundColor: '#0f172a',
                borderRadius: '0.75rem',
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: '2px solid transparent'
              }}
              onClick={() => onLandmarkSelect(landmark)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.borderColor = '#3b82f6'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.borderColor = 'transparent'
              }}
            >
              <div style={{ 
                fontSize: '2.5rem',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
              }}>
                {landmark.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ 
                  fontWeight: '600', 
                  marginBottom: '0.25rem', 
                  fontSize: '1.1rem' 
                }}>
                  {landmark.name}
                </h3>
                <p style={{ 
                  fontSize: '0.875rem', 
                  color: '#94a3b8', 
                  lineHeight: 1.4 
                }}>
                  {landmark.description}
                </p>
              </div>
              {userLocation && distances[landmark.id] !== undefined && (
                <div style={{
                  backgroundColor: distances[landmark.id] < 100 ? '#10b981' : '#3b82f6',
                  color: '#fff',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '1rem',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  whiteSpace: 'nowrap'
                }}>
                  {formatDistance(distances[landmark.id])}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default List