import React, { useState } from 'react';
import { X, Volume2, VolumeX, ChevronDown, ChevronUp, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { useSpeech } from '../../hooks/useSpeech';
import { calculateDistance } from '../../utils/geolocation';

const LandmarkCard: React.FC = () => {
  const { state, selectLandmark } = useAppContext();
  const { selectedLandmark, currentLocation, userSettings } = state;
  const [expanded, setExpanded] = useState(false);
  const { speak, stop, isPlaying, isPaused, pause, resume } = useSpeech();
  
  // Calculate distance to landmark if both locations are available
  const distance = selectedLandmark && currentLocation
    ? calculateDistance(
        currentLocation.lat,
        currentLocation.lng,
        selectedLandmark.coordinates.lat,
        selectedLandmark.coordinates.lng
      )
    : null;
  
  const handleClose = () => {
    // Stop audio if playing
    if (isPlaying) {
      stop();
    }
    selectLandmark(null);
  };
  
  const toggleExpanded = () => {
    setExpanded(!expanded);
  };
  
  const handleAudioToggle = () => {
    if (!selectedLandmark || !userSettings.audioEnabled) return;
    
    if (isPlaying) {
      if (isPaused) {
        resume();
      } else {
        pause();
      }
    } else {
      speak(selectedLandmark.audioGuide);
    }
  };
  
  if (!selectedLandmark) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        className={`fixed bottom-0 left-0 right-0 z-10 shadow-lg rounded-t-xl overflow-hidden ${
          userSettings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
        }`}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25 }}
      >
        <div className="flex justify-center p-2">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>
        
        <div className="relative">
          {/* Header with image */}
          <div 
            className="relative h-40 bg-cover bg-center"
            style={{ backgroundImage: `url(${selectedLandmark.imageUrl})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white">{selectedLandmark.name}</h2>
                  {distance && (
                    <div className="flex items-center text-white/80 text-sm mt-1">
                      <Navigation size={14} className="mr-1" />
                      {distance < 1000 
                        ? `${Math.round(distance)} m away` 
                        : `${(distance / 1000).toFixed(1)} km away`
                      }
                    </div>
                  )}
                </div>
                
                <button
                  onClick={handleClose}
                  className="p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors"
                  aria-label="Close landmark details"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className={`px-3 py-1 text-xs rounded-full ${
                selectedLandmark.category === 'historical' ? 'bg-amber-100 text-amber-800' :
                selectedLandmark.category === 'natural' ? 'bg-emerald-100 text-emerald-800' :
                selectedLandmark.category === 'cultural' ? 'bg-violet-100 text-violet-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {selectedLandmark.category.charAt(0).toUpperCase() + selectedLandmark.category.slice(1)}
              </span>
              
              {userSettings.audioEnabled && (
                <button
                  onClick={handleAudioToggle}
                  className={`p-2 rounded-full ${
                    isPlaying
                      ? 'bg-teal-100 text-teal-600 dark:bg-teal-800 dark:text-teal-200'
                      : userSettings.darkMode
                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  } transition-colors`}
                  aria-label={isPlaying ? (isPaused ? "Resume audio" : "Pause audio") : "Play audio guide"}
                >
                  {isPlaying ? (isPaused ? <Volume2 size={20} /> : <VolumeX size={20} />) : <Volume2 size={20} />}
                </button>
              )}
            </div>
            
            <p className={`${
              userSettings.darkMode ? 'text-gray-300' : 'text-gray-700'
            } ${expanded ? '' : 'line-clamp-3'}`}>
              {selectedLandmark.description}
            </p>
            
            <button
              onClick={toggleExpanded}
              className={`flex items-center justify-center w-full mt-2 py-2 ${
                userSettings.darkMode
                  ? 'text-gray-400 hover:text-gray-300'
                  : 'text-gray-500 hover:text-gray-700'
              } transition-colors`}
            >
              {expanded ? (
                <>
                  <span className="mr-1">Show less</span>
                  <ChevronUp size={16} />
                </>
              ) : (
                <>
                  <span className="mr-1">Show more</span>
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LandmarkCard;