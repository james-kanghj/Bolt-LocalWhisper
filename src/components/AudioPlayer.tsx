import React, { useEffect } from 'react'
import { Place } from '../types'
import { useAudio } from '../contexts/AudioContext'

interface AudioPlayerProps {
  place: Place
  onBack: () => void
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ place, onBack }) => {
  const { audioState, play, pause, resume, seek } = useAudio()

  useEffect(() => {
    // Auto-play when component mounts
    play(place.audioUrl)
    
    return () => {
      // Clean up when component unmounts
      pause()
    }
  }, [place.audioUrl, play, pause])

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value)
    seek(newTime)
  }

  const handlePlayPause = () => {
    if (audioState.isPlaying) {
      pause()
    } else {
      resume()
    }
  }

  const getEmoji = (category: string): string => {
    const emojis: { [key: string]: string } = {
      '궁궐': '🏯',
      '랜드마크': '🗼',
      '종교건축': '⛪',
      '박물관': '🏛️',
      '시장': '🏪'
    }
    return emojis[category] || '📍'
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header Image */}
      <div className="relative h-80 bg-gradient-to-br from-indigo-500 to-purple-600 overflow-hidden">
        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-8xl opacity-30">{getEmoji(place.category)}</span>
        </div>
        
        {place.imageUrl && (
          <img 
            src={place.imageUrl} 
            alt={place.name}
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-6 overflow-y-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{place.name}</h1>
        <p className="text-gray-600 mb-6">{place.category} · {place.nameEn}</p>
        
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <p className="text-gray-700 leading-relaxed">
            {place.description}
          </p>
        </div>

        {/* Additional Info Cards */}
        <div className="space-y-3">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-xl">📍</span> 위치 정보
            </h3>
            <p className="text-sm text-gray-600">
              GPS 좌표: {place.lat.toFixed(6)}, {place.lng.toFixed(6)}
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-xl">🎧</span> 오디오 가이드
            </h3>
            <p className="text-sm text-gray-600">
              이 장소에 대한 자세한 설명을 들으실 수 있습니다.
            </p>
          </div>
        </div>
      </div>

      {/* Audio Controls */}
      <div className="bg-white border-t border-gray-100 px-6 py-4 pb-safe">
        <div className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max={audioState.duration || 100}
              value={audioState.currentTime}
              onChange={handleProgressChange}
              className="audio-progress"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>{formatTime(audioState.currentTime)}</span>
              <span>{formatTime(audioState.duration)}</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-center gap-6">
            <button className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
              </svg>
            </button>
            
            <button
              onClick={handlePlayPause}
              className="w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors shadow-lg"
            >
              {audioState.isPlaying ? (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                </svg>
              ) : (
                <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
            </button>
            
            <button className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AudioPlayer