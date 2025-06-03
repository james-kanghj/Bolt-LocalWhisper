// src/hooks/useSpeech.ts

import { useState, useEffect, useCallback } from 'react';

interface SpeechHookResult {
  speak: (text: string) => void;
  stop: () => void;
  isPlaying: boolean;
  isPaused: boolean;
  pause: () => void;
  resume: () => void;
}

export const useSpeech = (): SpeechHookResult => {
  const [utterance, setUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  // Initialize speech synthesis
  useEffect(() => {
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
      console.error('Speech synthesis is not supported in this browser.');
      return;
    }
    
    // Handle cleanup
    return () => {
      if (utterance) {
        window.speechSynthesis.cancel();
      }
    };
  }, [utterance]);
  
  // Speak a text
  const speak = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    // Create a new utterance
    const newUtterance = new SpeechSynthesisUtterance(text);
    
    // Set voice (optional)
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(voice => voice.lang.includes('en'));
    if (englishVoice) {
      newUtterance.voice = englishVoice;
    }
    
    // Set callbacks
    newUtterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };
    
    newUtterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setUtterance(null);
    };
    
    newUtterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      setIsPlaying(false);
      setIsPaused(false);
      setUtterance(null);
    };
    
    // Start speaking
    setUtterance(newUtterance);
    window.speechSynthesis.speak(newUtterance);
  }, []);
  
  // Stop speaking
  const stop = useCallback(() => {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setUtterance(null);
  }, []);
  
  // Pause speaking
  const pause = useCallback(() => {
    if (!('speechSynthesis' in window) || !isPlaying || isPaused) return;
    
    window.speechSynthesis.pause();
    setIsPaused(true);
  }, [isPlaying, isPaused]);
  
  // Resume speaking
  const resume = useCallback(() => {
    if (!('speechSynthesis' in window) || !isPaused) return;
    
    window.speechSynthesis.resume();
    setIsPaused(false);
  }, [isPaused]);
  
  return {
    speak,
    stop,
    isPlaying,
    isPaused,
    pause,
    resume
  };
};