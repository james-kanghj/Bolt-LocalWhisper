// src/components/Map.tsx

import React from 'react'
import CustomMap from './CustomMap'
import { Landmark, Location } from '../types'

interface MapProps {
  landmarks: Landmark[]
  userLocation: Location | null
  distances: { [key: string]: number }
  selectedLandmark: Landmark | null
  onLandmarkSelect: (landmark: Landmark) => void
  onClose: () => void
}

// This is a wrapper component that uses CustomMap
// You can add Google Maps integration here later if needed
const Map: React.FC<MapProps> = (props) => {
  return <CustomMap {...props} />
}

export default Map