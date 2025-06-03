// src/components/Landmark/LandmarkCard.tsx

import { X, Volume2, ChevronDown, ChevronUp, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Landmark } from '../../types';

interface LandmarkCardProps {
  landmark: Landmark;
  distance?: number;
  onClose: () => void;
  onStartGuide: () => void;
}

export default function LandmarkCard({ landmark, distance, onClose, onStartGuide }: LandmarkCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-t-3xl shadow-2xl z-30 max-h-[80vh]"
    >
      {/* Handle Bar */}
      <div className="flex justify-center pt-3 pb-2">
        <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full" />
      </div>

      {/* Header */}
      <div className="px-6 pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{landmark.emoji}</span>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {landmark.name}
                </h2>
                {landmark.nameEn && (
                  <p className="text-gray-600 dark:text-gray-400">{landmark.nameEn}</p>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
        </div>

        {/* Quick Info */}
        <div className="flex items-center gap-4 mt-4">
          {landmark.category && (
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm rounded-full">
              {landmark.category}
            </span>
          )}
          {distance !== undefined && (
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
              <Navigation className="w-4 h-4" />
              <span>{Math.round(distance)}m</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-6">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {landmark.description}
        </p>

        {/* Expandable Details */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 mt-4 text-blue-600 dark:text-blue-400 text-sm font-medium"
        >
          {isExpanded ? '간단히 보기' : '자세히 보기'}
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-4">
                {landmark.address && (
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                      주소
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {landmark.address}
                    </p>
                  </div>
                )}
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                    GPS 좌표
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {landmark.lat.toFixed(6)}, {landmark.lng.toFixed(6)}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="px-6 py-4 mt-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={onStartGuide}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
        >
          <Volume2 className="w-5 h-5" />
          오디오 가이드 시작
        </button>
      </div>
    </motion.div>
  );
}