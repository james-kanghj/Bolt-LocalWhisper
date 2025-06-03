// src/components/Layout/Header.tsx

import { Menu, Settings, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  onSettingsClick: () => void;
  darkMode?: boolean;
  onDarkModeToggle?: () => void;
}

export default function Header({ 
  onMenuClick, 
  onSettingsClick,
  darkMode = false,
  onDarkModeToggle
}: HeaderProps) {
  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between px-4 h-16">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        </button>

        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          LocalWhisper
        </h1>

        <div className="flex items-center gap-2">
          {onDarkModeToggle && (
            <button
              onClick={onDarkModeToggle}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>
          )}
          <button
            onClick={onSettingsClick}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Settings className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
        </div>
      </div>
    </header>
  );
}