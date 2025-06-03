import React from 'react'
import { Landmark } from '../types'

interface ProximityAlertProps {
  place: Landmark
}

const ProximityAlert: React.FC<ProximityAlertProps> = ({ place }) => {
  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      left: '1rem',
      right: '1rem',
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      borderRadius: '1rem',
      padding: '1.5rem',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
      animation: 'slideInUp 0.5s ease-out',
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ 
          fontSize: '3rem',
          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
        }}>
          {place.emoji}
        </div>
        <div>
          <h3 style={{ 
            fontSize: '1.25rem', 
            fontWeight: '700', 
            marginBottom: '0.25rem' 
          }}>
            {place.name}이 가까워요!
          </h3>
          <p style={{ opacity: 0.9, fontSize: '0.875rem' }}>
            100m 이내에 있습니다
          </p>
        </div>
      </div>
      <p style={{ marginBottom: '1rem', opacity: 0.95, lineHeight: 1.5 }}>
        {place.description}
      </p>
      <button style={{
        width: '100%',
        backgroundColor: '#fff',
        color: '#059669',
        padding: '0.75rem 1.5rem',
        borderRadius: '0.75rem',
        border: 'none',
        fontWeight: '600',
        fontSize: '1rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        transition: 'transform 0.2s'
      }}
      onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
      onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <span>🎧</span> 오디오 가이드 시작
      </button>

      <style>{`
        @keyframes slideInUp {
          from { 
            opacity: 0; 
            transform: translateY(100%); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
      `}</style>
    </div>
  )
}

export default ProximityAlert