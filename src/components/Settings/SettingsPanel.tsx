// src/components/Settings/SettingsPanel.tsx

import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX, Bell, BellOff, Wifi, WifiOff, Sun, Moon } from 'lucide-react';
import { UserSettings } from '../../types';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onSettingsChange: (settings: Partial<UserSettings>) => void;
}

export default function SettingsPanel({ isOpen, onClose, settings, onSettingsChange }: SettingsPanelProps) {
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
          
          {/* Settings Panel */}
          <motion.div
            initial={{ x: 300 }}
            animate={{ x: 0 }}
            exit={{ x: 300 }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-80 bg-white dark:bg-gray-900 shadow-xl z-50"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                설정
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </div>
            
            <div className="overflow-y-auto h-[calc(100%-73px)] p-4 space-y-6">
              {/* Sound Settings */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  소리 설정
                </h3>
                <button
                  onClick={() => onSettingsChange({ soundEnabled: !settings.soundEnabled })}
                  className="w-full flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {settings.soundEnabled ? (
                      <Volume2 className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    ) : (
                      <VolumeX className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    )}
                    <span className="text-gray-900 dark:text-white">소리 효과</span>
                  </div>
                  <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                    settings.soundEnabled ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}>
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      settings.soundEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </div>
                </button>
              </div>

              {/* Notification Settings */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  알림 설정
                </h3>
                <button
                  onClick={() => onSettingsChange({ 
                    notifications: { 
                      ...settings.notifications, 
                      proximity: !settings.notifications.proximity 
                    } 
                  })}
                  className="w-full flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {settings.notifications.proximity ? (
                      <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    ) : (
                      <BellOff className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    )}
                    <span className="text-gray-900 dark:text-white">근접 알림</span>
                  </div>
                  <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                    settings.notifications.proximity ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}>
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      settings.notifications.proximity ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </div>
                </button>
              </div>

              {/* Offline Mode */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  오프라인 모드
                </h3>
                <button
                  onClick={() => onSettingsChange({ offlineMode: !settings.offlineMode })}
                  className="w-full flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {settings.offlineMode ? (
                      <WifiOff className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    ) : (
                      <Wifi className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    )}
                    <span className="text-gray-900 dark:text-white">오프라인 모드</span>
                  </div>
                  <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                    settings.offlineMode ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}>
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      settings.offlineMode ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </div>
                </button>
              </div>

              {/* Theme */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  테마
                </h3>
                <button
                  onClick={() => onSettingsChange({ darkMode: !settings.darkMode })}
                  className="w-full flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {settings.darkMode ? (
                      <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    ) : (
                      <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    )}
                    <span className="text-gray-900 dark:text-white">다크 모드</span>
                  </div>
                  <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                    settings.darkMode ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}>
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      settings.darkMode ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </div>
                </button>
              </div>

              {/* Proximity Distance */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  근접 거리 설정
                </h3>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="50"
                    max="500"
                    step="50"
                    value={settings.proximityDistance}
                    onChange={(e) => onSettingsChange({ proximityDistance: parseInt(e.target.value) })}
                    className="w-full"
                  />
                  <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                    {settings.proximityDistance}m
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}