// src/App.tsx
import { useState, useEffect } from 'react'
import { useLocation } from './context/LocationContext'
import { Landmark, ViewMode } from './types'
import { SEOUL_LANDMARKS } from './data/landmarks'
import { useProximity } from './hooks/useProximity'
import CustomMap from './components/CustomMap'
import ProximityAlert from './components/ProximityAlert'
import Layout from './components/Layout'
import List from './components/List'
import logger from './utils/logger'

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null)

  const locationContext = useLocation()
  const { nearbyPlace, distances, checkProximity } = useProximity()

  const userLocation = locationContext?.location
  const locationError = locationContext?.error
  const startWatchingLocation = locationContext?.startWatchingLocation
  const isWatching = locationContext?.isWatching

  // 근접 감지 로직만 유지 (자동 위치 요청 제거)
  useEffect(() => {
    if (userLocation) {
      // 100m 이내의 랜드마크 체크
      checkProximity(SEOUL_LANDMARKS, userLocation)
    }
  }, [userLocation, checkProximity])

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Layout viewMode={viewMode} onViewModeChange={setViewMode}>
        {/* 위치 권한 버튼 - 최상단에 표시 */}
        <div style={{ position: 'relative', zIndex: 9999 }}>
          {!userLocation && !isWatching && (
            <button
              onClick={() => {
                logger.log('위치 권한 버튼 클릭')
                if (startWatchingLocation) {
                  startWatchingLocation()
                } else {
                  logger.error('startWatchingLocation 함수가 없습니다')
                }
              }}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                padding: '10px 20px',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
              }}
              aria-label="위치 권한 허용"
            >
              📍 위치 권한 허용
            </button>
          )}
        </div>

        {viewMode === 'map' ? (
          <CustomMap
            landmarks={SEOUL_LANDMARKS}
            userLocation={userLocation}
            selectedLandmark={selectedLandmark}
            onLandmarkSelect={setSelectedLandmark}
            onClose={() => setSelectedLandmark(null)}
          />
        ) : (
          <List
            landmarks={SEOUL_LANDMARKS}
            userLocation={userLocation}
            distances={distances}
            nearbyPlace={nearbyPlace}
            onLandmarkSelect={setSelectedLandmark}
          />
        )}

        {/* Location Error Alert */}
        {locationError && (
          <div style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            right: '1rem',
            backgroundColor: '#dc2626',
            color: '#fff',
            padding: '0.75rem 1rem',
            borderRadius: '0.5rem',
            fontSize: '0.875rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            zIndex: 40
          }}>
            <span>⚠️</span> {locationError}
          </div>
        )}

        {/* Debug Info - 개발 환경에서만 표시 */}
        {import.meta.env.DEV && (
          <div style={{
            position: 'fixed',
            bottom: '100px',
            left: '10px',
            padding: '10px',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            color: '#fff',
            fontSize: '12px',
            borderRadius: '4px',
            fontFamily: 'monospace',
            zIndex: 10000
          }}>
            <div>Location: {userLocation ? `${userLocation.lat.toFixed(6)}, ${userLocation.lng.toFixed(6)}` : 'null'}</div>
            <div>isWatching: {isWatching ? 'true' : 'false'}</div>
            <div>Error: {locationError || 'none'}</div>
            <div>Context OK: {locationContext ? 'yes' : 'no'}</div>
          </div>
        )}

        {/* Proximity Alert */}
        {nearbyPlace && <ProximityAlert place={nearbyPlace} />}
      </Layout>
    </div>
  )
}

export default App