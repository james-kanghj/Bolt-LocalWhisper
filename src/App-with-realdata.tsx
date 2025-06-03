import { useState, useEffect } from 'react'
import { Landmark, ViewMode } from './types'
import { SEOUL_LANDMARKS } from './data/landmarks'
import { useGeolocation } from './hooks/useGeolocation'
import { useProximity } from './hooks/useProximity'
import { useRealPlaces } from './hooks/useRealPlaces'
import SimpleCustomMap from './components/SimpleCustomMap'
import ProximityAlert from './components/ProximityAlert'
import Layout from './components/Layout'
import List from './components/List'

// 환경 변수 또는 설정에서 가져오기
const USE_REAL_DATA = import.meta.env.VITE_USE_REAL_DATA === 'true'
const API_SERVICE = import.meta.env.VITE_API_SERVICE || 'seoul' // 'google', 'tour', 'seoul'
const API_KEY = import.meta.env.VITE_API_KEY || ''

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null)
  const [searchKeyword, setSearchKeyword] = useState('')
  
  const { location: userLocation, error: locationError } = useGeolocation()
  const { nearbyPlace, distances, checkProximity } = useProximity()
  
  // 실제 데이터 사용
  const {
    landmarks: realLandmarks,
    isLoading,
    error: dataError,
    searchByKeyword,
    refresh
  } = useRealPlaces({
    service: API_SERVICE as 'google' | 'tour' | 'seoul',
    apiKey: API_KEY,
    radius: 2000,
    types: ['tourist_attraction', 'museum', 'park'],
    autoLoad: USE_REAL_DATA
  })

  // 사용할 랜드마크 데이터 결정
  const landmarks = USE_REAL_DATA ? realLandmarks : SEOUL_LANDMARKS

  // Check proximity when user location or landmarks change
  useEffect(() => {
    if (userLocation && landmarks.length > 0) {
      checkProximity(landmarks, userLocation)
    }
  }, [userLocation, landmarks, checkProximity])

  // 검색 처리
  const handleSearch = async () => {
    if (searchKeyword.trim() && USE_REAL_DATA) {
      await searchByKeyword(searchKeyword)
    }
  }

  return (
    <Layout viewMode={viewMode} onViewModeChange={setViewMode}>
      {/* Search Bar for Real Data */}
      {USE_REAL_DATA && viewMode === 'map' && (
        <div style={{
          position: 'absolute',
          top: '1rem',
          left: '1rem',
          right: '1rem',
          zIndex: 40,
          display: 'flex',
          gap: '0.5rem'
        }}>
          <input
            type="text"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="장소 검색..."
            style={{
              flex: 1,
              padding: '0.75rem',
              borderRadius: '0.5rem',
              border: '1px solid #334155',
              backgroundColor: '#1e293b',
              color: '#fff',
              fontSize: '0.875rem'
            }}
          />
          <button
            onClick={handleSearch}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              backgroundColor: '#3b82f6',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: '600'
            }}
          >
            검색
          </button>
          <button
            onClick={refresh}
            style={{
              padding: '0.75rem',
              borderRadius: '0.5rem',
              backgroundColor: '#334155',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
            title="새로고침"
          >
            🔄
          </button>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 100,
          backgroundColor: 'rgba(0,0,0,0.8)',
          padding: '2rem',
          borderRadius: '1rem',
          color: '#fff',
          textAlign: 'center'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '3px solid #334155',
            borderTopColor: '#3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }} />
          <p>장소를 불러오는 중...</p>
        </div>
      )}

      {viewMode === 'map' ? (
        <SimpleCustomMap
          landmarks={landmarks}
          userLocation={userLocation}
          distances={distances}
          selectedLandmark={selectedLandmark}
          onLandmarkSelect={setSelectedLandmark}
          onClose={() => setSelectedLandmark(null)}
        />
      ) : (
        <List
          landmarks={landmarks}
          userLocation={userLocation}
          distances={distances}
          nearbyPlace={nearbyPlace}
          onLandmarkSelect={setSelectedLandmark}
        />
      )}

      {/* Error Messages */}
      {(locationError || dataError) && viewMode === 'map' && (
        <div style={{
          position: 'absolute',
          bottom: '1rem',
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
          <span>⚠️</span> {locationError || dataError}
        </div>
      )}

      {/* Data Source Info */}
      {viewMode === 'map' && (
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          right: '1rem',
          backgroundColor: 'rgba(0,0,0,0.5)',
          color: '#fff',
          padding: '0.5rem 0.75rem',
          borderRadius: '0.25rem',
          fontSize: '0.75rem',
          zIndex: 30
        }}>
          {USE_REAL_DATA ? `실시간 데이터 (${API_SERVICE})` : '샘플 데이터'}
        </div>
      )}

      {/* Proximity Alert */}
      {nearbyPlace && <ProximityAlert place={nearbyPlace} />}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </Layout>
  )
}

export default App