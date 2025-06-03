// src/context/AudioContext.tsx

import React, { createContext, useContext, useState, useRef, useCallback } from 'react'
import { AudioState } from '../types'

interface AudioContextType {
  audioState: AudioState
  play: (url: string) => Promise<void>
  pause: () => void
  resume: () => void
  stop: () => void
  seek: (time: number) => void
  setVolume: (volume: number) => void
}

const AudioContext = createContext<AudioContextType | undefined>(undefined)

export const useAudio = () => {
  const context = useContext(AudioContext)
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider')
  }
  return context
}

interface AudioProviderProps {
  children: React.ReactNode
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [audioState, setAudioState] = useState<AudioState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1
  })

  const play = useCallback(async (url: string) => {
    try {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }

      const audio = new Audio(url)
      audioRef.current = audio

      // Set up event listeners
      audio.addEventListener('loadedmetadata', () => {
        setAudioState((prev: AudioState) => ({
          ...prev,
          duration: audio.duration
        }))
      })

      audio.addEventListener('timeupdate', () => {
        setAudioState((prev: AudioState) => ({
          ...prev,
          currentTime: audio.currentTime
        }))
      })

      audio.addEventListener('ended', () => {
        setAudioState((prev: AudioState) => ({
          ...prev,
          isPlaying: false,
          currentTime: 0
        }))
      })

      audio.addEventListener('play', () => {
        setAudioState((prev: AudioState) => ({
          ...prev,
          isPlaying: true
        }))
      })

      audio.addEventListener('pause', () => {
        setAudioState((prev: AudioState) => ({
          ...prev,
          isPlaying: false
        }))
      })

      await audio.play()
    } catch (error) {
      console.error('Error playing audio:', error)
    }
  }, [])

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
  }, [])

  const resume = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play()
    }
  }, [])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      setAudioState((prev: AudioState) => ({
        ...prev,
        isPlaying: false,
        currentTime: 0
      }))
    }
  }, [])

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
    }
  }, [])

  const setVolume = useCallback((volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
    setAudioState((prev: AudioState) => ({
      ...prev,
      volume
    }))
  }, [])

  const value: AudioContextType = {
    audioState,
    play,
    pause,
    resume,
    stop,
    seek,
    setVolume
  }

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  )
}