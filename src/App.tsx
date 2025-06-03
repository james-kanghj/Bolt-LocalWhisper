import { useState, useEffect } from 'react'
import { Landmark, ViewMode } from './types'
import { SEOUL_LANDMARKS } from './data/landmarks'
import { useGeolocation } from './hooks/useGeolocation'
import { useProximity } from './hooks/useProximity'
import CustomMap from './components/CustomMap'
import ProximityAlert from './components/ProximityAlert'
import Layout from './components/Layout'
import List from './components/List'

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null)
  
  const { location: userLocation, error: locationError } = useGeolocation()
  const { nearbyPlace, distances, checkProximity } = useProximity()

  // Check proximity when user location changes
  useEffect(() => {
    if (userLocation) {
      checkProximity(SEOUL_LANDMARKS, userLocation)
    }
  }, [userLocation, checkProximity])

  return (
    <Layout viewMode={viewMode} onViewModeChange={setViewMode}>
      {viewMode === 'map' ? (
        <CustomMap
          landmarks={SEOUL_LANDMARKS}
          userLocation={userLocation}
          distances={distances}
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
      {locationError && viewMode === 'map' && (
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

      {/* Proximity Alert */}
      {nearbyPlace && <ProximityAlert place={nearbyPlace} />}
    </Layout>
  )
}

export default App