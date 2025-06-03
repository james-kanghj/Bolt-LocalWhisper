// src/components/Layout/Layout.tsx

import { useState } from 'react';
import { ViewMode } from '../../types';
import Header from './Header';
import Sidebar from './Sidebar';
import SettingsPanel from '../Settings/SettingsPanel';
import { useApp } from '../../context/AppContext';
import { Map, List } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export default function Layout({ children, viewMode, onViewModeChange }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { state, dispatch } = useApp();

  return (
    <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      <Header
        onMenuClick={() => setSidebarOpen(true)}
        onSettingsClick={() => setSettingsOpen(true)}
        darkMode={state.settings.darkMode}
        onDarkModeToggle={() => 
          dispatch({ 
            type: 'UPDATE_SETTINGS', 
            payload: { darkMode: !state.settings.darkMode } 
          })
        }
      />
      
      <div className="flex-1 relative overflow-hidden">
        {children}
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-around h-16">
          <button
            onClick={() => onViewModeChange('map')}
            className={`flex flex-col items-center gap-1 px-6 py-2 rounded-lg transition-colors ${
              viewMode === 'map'
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            <Map className="w-5 h-5" />
            <span className="text-xs">지도</span>
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`flex flex-col items-center gap-1 px-6 py-2 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            <List className="w-5 h-5" />
            <span className="text-xs">목록</span>
          </button>
        </div>
      </div>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        landmarks={state.landmarks}
        onLandmarkSelect={(landmark) => {
          dispatch({ type: 'SET_SELECTED_LANDMARK', payload: landmark });
          setSidebarOpen(false);
        }}
      />

      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={state.settings}
        onSettingsChange={(settings) => 
          dispatch({ type: 'UPDATE_SETTINGS', payload: settings })
        }
      />
    </div>
  );
}