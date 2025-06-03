import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Navigation, MapPin } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { calculateDistance } from '../../utils/geolocation';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { state, selectLandmark } = useAppContext();
  const { landmarks, currentLocation, userSettings } = state;
  
  const handleLandmarkClick = (landmark: any) => {
    selectLandmark(landmark);
    onClose();
  };
  
  // Sort landmarks by distance if location is available
  const sortedLandmarks = [...landmarks].sort((a, b) => {
    if (!currentLocation) return 0;
    
    const distanceA = calculateDistance(
      currentLocation.lat,
      currentLocation.lng,
      a.coordinates.lat,
      a.coordinates.lng
    );
    
    const distanceB = calculateDistance(
      currentLocation.lat,
      currentLocation.lng,
      b.coordinates.lat,
      b.coordinates.lng
    );
    
    return distanceA - distanceB;
  });
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Sidebar */}
          <motion.div
            className={`fixed top-0 left-0 h-full w-72 z-30 ${
              userSettings.darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'
            }`}
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold">Nearby Landmarks</h2>
              <button
                onClick={onClose}
                className={`p-1 rounded-full ${
                  userSettings.darkMode 
                    ? 'hover:bg-gray-800' 
                    : 'hover:bg-gray-100'
                }`}
                aria-label="Close sidebar"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="overflow-y-auto h-[calc(100%-64px)]">
              {sortedLandmarks.length > 0 ? (
                <ul>
                  {sortedLandmarks.map(landmark => {
                    const distance = currentLocation
                      ? calculateDistance(
                          currentLocation.lat,
                          currentLocation.lng,
                          landmark.coordinates.lat,
                          landmark.coordinates.lng
                        )
                      : null;
                    
                    return (
                      <li key={landmark.id}>
                        <button
                          onClick={() => handleLandmarkClick(landmark)}
                          className={`w-full p-4 text-left flex items-start border-b ${
                            userSettings.darkMode 
                              ? 'border-gray-700 hover:bg-gray-800' 
                              : 'border-gray-100 hover:bg-gray-50'
                          } transition-colors`}
                        >
                          <div className="flex-shrink-0 mr-3 mt-1">
                            <MapPin 
                              size={20} 
                              className={
                                landmark.category === 'historical' ? 'text-amber-500' :
                                landmark.category === 'natural' ? 'text-green-500' :
                                landmark.category === 'cultural' ? 'text-purple-500' :
                                'text-blue-500'
                              } 
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium">{landmark.name}</h3>
                            <p className={`text-sm ${
                              userSettings.darkMode ? 'text-gray-400' : 'text-gray-500'
                            } line-clamp-2`}>
                              {landmark.description.substring(0, 80)}...
                            </p>
                            {distance && (
                              <div className={`mt-1 text-xs flex items-center ${
                                userSettings.darkMode ? 'text-gray-400' : 'text-gray-500'
                              }`}>
                                <Navigation size={12} className="mr-1" />
                                {distance < 1000 
                                  ? `${Math.round(distance)} m` 
                                  : `${(distance / 1000).toFixed(1)} km`
                                }
                              </div>
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="p-4 text-center text-gray-500">
                  <p>No landmarks found.</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;