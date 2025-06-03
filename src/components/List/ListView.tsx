import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { calculateDistance } from '../../utils/geolocation';

const ListView: React.FC = () => {
  const { state, selectLandmark } = useAppContext();
  const { landmarks, currentLocation, userSettings } = state;
  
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
    <div className={`h-full overflow-y-auto pt-16 pb-4 ${
      userSettings.darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'
    }`}>
      <div className="max-w-md mx-auto px-4">
        <h2 className="text-xl font-bold my-4">Nearby Landmarks</h2>
        
        {sortedLandmarks.length > 0 ? (
          <ul className="space-y-3">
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
                <motion.li 
                  key={landmark.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    onClick={() => selectLandmark(landmark)}
                    className={`w-full text-left ${
                      userSettings.darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'
                    } shadow-sm rounded-lg overflow-hidden transition-colors`}
                  >
                    <div 
                      className="h-32 bg-cover bg-center relative"
                      style={{ backgroundImage: `url(${landmark.imageUrl})` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                        <span className={`px-2 py-1 text-xs rounded-full text-white ${
                          landmark.category === 'historical' ? 'bg-amber-500/80' :
                          landmark.category === 'natural' ? 'bg-emerald-500/80' :
                          landmark.category === 'cultural' ? 'bg-violet-500/80' :
                          'bg-blue-500/80'
                        }`}>
                          {landmark.category.charAt(0).toUpperCase() + landmark.category.slice(1)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-3">
                      <div className="flex justify-between">
                        <h3 className="font-medium">{landmark.name}</h3>
                        {distance && (
                          <div className={`flex items-center text-xs ${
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
                      <p className={`mt-1 text-sm line-clamp-2 ${
                        userSettings.darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {landmark.description}
                      </p>
                    </div>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        ) : (
          <div className={`text-center py-8 ${
            userSettings.darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            <MapPin size={48} className="mx-auto mb-3 opacity-50" />
            <p>No landmarks found nearby.</p>
            <p className="text-sm mt-1">Try exploring a different area.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListView;