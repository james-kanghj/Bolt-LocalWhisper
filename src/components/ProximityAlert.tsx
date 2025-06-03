// src/components/ProximityAlert.tsx

import { motion } from 'framer-motion';
import { Landmark } from '../types';
import { Bell } from 'lucide-react';

interface ProximityAlertProps {
  place: Landmark;
}

export default function ProximityAlert({ place }: ProximityAlertProps) {
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      className="fixed top-4 left-4 right-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 z-50"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
          <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {place.name}이(가) 가까워요!
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {place.description}
          </p>
        </div>
        <span className="text-2xl">{place.emoji}</span>
      </div>
    </motion.div>
  );
}