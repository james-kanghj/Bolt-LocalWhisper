// src/components/SimpleCustomMap.tsx

import MapView from './Map/MapView';
import { Landmark } from '../types';

interface SimpleCustomMapProps {
  landmarks: Landmark[];
  userLocation: { lat: number; lng: number } | null;
  distances: { [key: string]: number };
  selectedLandmark: Landmark | null;
  onLandmarkSelect: (landmark: Landmark | null) => void;
}

export default function SimpleCustomMap(props: SimpleCustomMapProps) {
  return <MapView {...props} />;
}