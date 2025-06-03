// src/components/Layout/Sidebar.tsx

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Landmark } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  landmarks: Landmark[];
  onLandmarkSelect: (landmark: Landmark) => void;
}

export default function Sidebar({ isOpen, onClose, landmarks, onLandmarkSelect }: SidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed left-0 top-0 h-full w-80 bg-white dark:bg-gray-900 shadow-xl z-50"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                랜드마크 목록
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </div>
            
            <div className="overflow-y-auto h-[calc(100%-73px)]">
              <div className="p-4 space-y-3">
                {landmarks.map((landmark) => (
                  <button
                    key={landmark.id}
                    onClick={() => {
                      onLandmarkSelect(landmark);
                      onClose();
                    }}
                    className="w-full text-left p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{landmark.emoji}</span>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {landmark.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {landmark.description}
                        </p>
                        {landmark.category && (
                          <span className="inline-block mt-2 px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                            {landmark.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}