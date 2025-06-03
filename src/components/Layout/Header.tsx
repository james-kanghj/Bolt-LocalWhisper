import React from 'react';
import { Menu, Map, Settings, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';

interface HeaderProps {
  toggleSidebar: () => void;
  toggleSettings: () => void;
  activeView: 'map' | 'list';
  setActiveView: (view: 'map' | 'list') => void;
}

const Header: React.FC<HeaderProps> = ({ 
  toggleSidebar, 
  toggleSettings, 
  activeView, 
  setActiveView 
}) => {
  const { state, updateSettings } = useAppContext();
  const { darkMode } = state.userSettings;
  
  const toggleDarkMode = () => {
    updateSettings({ darkMode: !darkMode });
  };
  
  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-10 px-4 py-3 flex items-center justify-between ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-teal-600 text-white'
      }`}
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center">
        <button 
          onClick={toggleSidebar}
          className="mr-3 p-1 rounded-full hover:bg-white/20 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-bold">LocalWhisper</h1>
      </div>
      
      <div className="flex items-center space-x-2">
        <div className={`flex rounded-full p-1 ${darkMode ? 'bg-gray-800' : 'bg-teal-700'}`}>
          <button
            className={`p-1.5 rounded-full transition-colors ${
              activeView === 'map' 
                ? 'bg-white text-teal-700' 
                : 'text-white hover:bg-white/20'
            }`}
            onClick={() => setActiveView('map')}
            aria-label="Map view"
          >
            <Map size={20} />
          </button>
          <button
            className={`p-1.5 rounded-full transition-colors ${
              activeView === 'list' 
                ? 'bg-white text-teal-700' 
                : 'text-white hover:bg-white/20'
            }`}
            onClick={() => setActiveView('list')}
            aria-label="List view"
          >
            <Menu size={20} />
          </button>
        </div>
        
        <button
          onClick={toggleDarkMode}
          className="p-1 rounded-full hover:bg-white/20 transition-colors"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
        
        <button
          onClick={toggleSettings}
          className="p-1 rounded-full hover:bg-white/20 transition-colors"
          aria-label="Settings"
        >
          <Settings size={24} />
        </button>
      </div>
    </motion.header>
  );
};

export default Header;