// src/main.tsx

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { AppProvider } from './context/AppContext'
import { LocationProvider } from './context/LocationContext'
import { AudioProvider } from './context/AudioContext'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppProvider>
      <LocationProvider>
        <AudioProvider>
          <App />
        </AudioProvider>
      </LocationProvider>
    </AppProvider>
  </React.StrictMode>,
)