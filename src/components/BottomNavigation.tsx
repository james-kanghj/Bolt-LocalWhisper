// src/components/BottomNavigation.tsx

import React from 'react'

interface BottomNavigationProps {
  currentView: 'map' | 'audio' | 'details'
  onNavigate: (view: 'map' | 'audio' | 'details') => void
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    {
      id: 'map',
      label: '지도',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      )
    },
    {
      id: 'trips',
      label: '여행',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
          <polyline strokeLinecap="round" strokeLinejoin="round" points="3.27 6.96 12 12.01 20.73 6.96"/>
          <line strokeLinecap="round" strokeLinejoin="round" x1="12" y1="22.08" x2="12" y2="12"/>
        </svg>
      )
    },
    {
      id: 'settings',
      label: '설정',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1m20.73-6.27l-4.24 4.24m-10.98 0l-4.24-4.24m17.44 10.98l-4.24-4.24m-10.98 0l-4.24 4.24"/>
        </svg>
      )
    }
  ]

  return (
    <div className="bg-white border-t border-gray-100">
      <div className="flex justify-around items-center py-2 pb-safe">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => item.id === 'map' && onNavigate('map')}
            className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors ${
              currentView === 'map' && item.id === 'map'
                ? 'text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            disabled={item.id !== 'map'} // Only map is functional for now
          >
            {item.icon}
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default BottomNavigation