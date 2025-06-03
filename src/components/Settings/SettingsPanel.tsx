import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX, Bell, BellOff, Wifi, WifiOff, Sun, Moon } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose }) => {
  const { state, updateSettings } = useAppContext();
  const { userSettings, isOffline } = state;
  
  const toggleSetting = (setting: keyof typeof userSettings) => {
    updateSettings({ [setting]: !userSettings[setting as keyof typeof userSettings] });
  };
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Settings Panel */}
          <motion.div
            className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-11/12 max-w-md z-50 rounded-xl shadow-lg ${
              userSettings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
            }`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold">Settings</h2>
              <button
                onClick={onClose}
                className={`p-1 rounded-full ${
                  userSettings.darkMode 
                    ? 'hover:bg-gray-700' 
                    : 'hover:bg-gray-100'
                }`}
                aria-label="Close settings"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-4">
              <ul className="space-y-4">
                <li>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {userSettings.audioEnabled ? (
                        <Volume2 className="mr-3 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <VolumeX className="mr-3 text-gray-400" />
                      )}
                      <span>Audio Narration</span>
                    </div>
                    <button
                      onClick={() => toggleSetting('audioEnabled')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        userSettings.audioEnabled 
                          ? 'bg-teal-600' 
                          : userSettings.darkMode 
                            ? 'bg-gray-600' 
                            : 'bg-gray-300'
                      }`}
                    >
                      <span 
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          userSettings.audioEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </li>
                
                <li>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {userSettings.notificationsEnabled ? (
                        <Bell className="mr-3 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <BellOff className="mr-3 text-gray-400" />
                      )}
                      <span>Proximity Notifications</span>
                    </div>
                    <button
                      onClick={() => toggleSetting('notificationsEnabled')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        userSettings.notificationsEnabled 
                          ? 'bg-teal-600' 
                          : userSettings.darkMode 
                            ? 'bg-gray-600' 
                            : 'bg-gray-300'
                      }`}
                    >
                      <span 
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          userSettings.notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </li>
                
                <li>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {userSettings.offlineMode ? (
                        <WifiOff className="mr-3 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <Wifi className="mr-3 text-gray-400" />
                      )}
                      <span>Offline Mode</span>
                    </div>
                    <button
                      onClick={() => toggleSetting('offlineMode')}
                      disabled={isOffline}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        userSettings.offlineMode || isOffline
                          ? 'bg-teal-600' 
                          : userSettings.darkMode 
                            ? 'bg-gray-600' 
                            : 'bg-gray-300'
                      } ${isOffline ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <span 
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          userSettings.offlineMode || isOffline ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  {isOffline && (
                    <p className="text-xs text-amber-500 mt-1 pl-8">
                      You are currently offline. Offline mode is automatically enabled.
                    </p>
                  )}
                </li>
                
                <li>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {userSettings.darkMode ? (
                        <Moon className="mr-3 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <Sun className="mr-3 text-amber-500" />
                      )}
                      <span>Dark Mode</span>
                    </div>
                    <button
                      onClick={() => toggleSetting('darkMode')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        userSettings.darkMode 
                          ? 'bg-teal-600' 
                          : userSettings.darkMode 
                            ? 'bg-gray-600' 
                            : 'bg-gray-300'
                      }`}
                    >
                      <span 
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          userSettings.darkMode ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </li>
              </ul>
              
              <div className="mt-6 text-xs text-center text-gray-500 dark:text-gray-400">
                <p>LocalWhisper v0.1.0</p>
                <p className="mt-1">© 2025 LocalWhisper</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SettingsPanel;