import React from 'react'
import { ViewMode } from '../types'

interface LayoutProps {
  children: React.ReactNode
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
}

const Layout: React.FC<LayoutProps> = ({ children, viewMode, onViewModeChange }) => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0f172a',
      color: '#fff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
        padding: '1.5rem 1rem',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <h1 style={{ 
          fontSize: '1.75rem', 
          fontWeight: '800', 
          textAlign: 'center',
          marginBottom: '0.5rem',
          textShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          LocalWhisper 🗺️
        </h1>
        
        {/* View Mode Toggle */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          maxWidth: '300px',
          margin: '0 auto',
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: '0.75rem',
          padding: '0.25rem'
        }}>
          <button
            onClick={() => onViewModeChange('map')}
            style={{
              flex: 1,
              padding: '0.5rem',
              border: 'none',
              borderRadius: '0.5rem',
              backgroundColor: viewMode === 'map' ? '#fff' : 'transparent',
              color: viewMode === 'map' ? '#3b82f6' : '#fff',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            🗺️ 지도
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            style={{
              flex: 1,
              padding: '0.5rem',
              border: 'none',
              borderRadius: '0.5rem',
              backgroundColor: viewMode === 'list' ? '#fff' : 'transparent',
              color: viewMode === 'list' ? '#3b82f6' : '#fff',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            📋 목록
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, position: 'relative', display: 'flex' }}>
        {children}
      </div>
    </div>
  )
}

export default Layout