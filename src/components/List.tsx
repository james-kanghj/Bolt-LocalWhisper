// src/components/List.tsx

import ListView from './List/ListView';
import { Landmark } from '../types';

interface ListProps {
  landmarks: Landmark[];
  userLocation: { lat: number; lng: number } | null;
  distances: { [key: string]: number };
  nearbyPlace: Landmark | null;
  onLandmarkSelect: (landmark: Landmark) => void;
}

export default function List(props: ListProps) {
  return <ListView {...props} />;
}