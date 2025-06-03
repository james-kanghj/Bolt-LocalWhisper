// src/components/List/ListView.tsx

import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';
import { Landmark } from '../../types';

interface ListViewProps {
  landmarks: Landmark[];
  userLocation: { lat: number; lng: number } | null;
  distances: { [key: string]: number };
  onLandmarkSelect: (landmark: Landmark) => void;
}

export default function ListView({ landmarks, userLocation, distances, onLandmarkSelect }: ListViewProps) {
  // Sort landmarks by distance if user location is available
  const sortedLandmarks = userLocation
    ? [...landmarks].sort((a, b) => (distances[a.id] || Infinity) - (distances[b.id] || Infinity))
    : landmarks;

  return (
    <div className="h-full overflow-y-auto bg-gray-50 dark:bg-gray-900">
      <div className="p-4 space-y-4">
        {sortedLandmarks.map((landmark, index) => (
          <motion.div
            key={landmark.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <button
              onClick={() => onLandmarkSelect(landmark)}
              className="w-full bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{landmark.emoji}</div>
                <div className="flex-1 text-left">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {landmark.name}
                  </h3>
                  {landmark.nameEn && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {landmark.nameEn}
                    </p>
                  )}
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                    {landmark.description}
                  </p>
                  <div className="flex items-center gap-4 mt-3">
                    {landmark.category && (
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                        {landmark.category}
                      </span>
                    )}
                    {distances[landmark.id] && (
                      <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                        <Navigation className="w-4 h-4" />
                        <span>{Math.round(distances[landmark.id])}m</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}