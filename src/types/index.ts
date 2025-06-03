// src/types/index.ts

// 기본 위치 타입
export interface Location {
  lat: number
  lng: number
}

// 좌표 타입
export interface Coordinates {
  lat: number
  lng: number
}

// 랜드마크 타입 - 모든 속성 포함
export interface Landmark {
  id: string
  name: string
  nameEn?: string
  lat: number  // 직접 속성으로 포함
  lng: number  // 직접 속성으로 포함
  description: string
  emoji: string  // 직접 속성으로 포함
  category?: string
  coordinates?: Coordinates  // 선택적 속성
  audioUrl?: string
  imageUrl?: string
  address?: string
  radius?: number  // 근접 반경
}

// Place 타입 (Landmark의 별칭)
export type Place = Landmark

// 사용자 위치 타입
export interface UserLocation extends Location {
  accuracy?: number
  heading?: number
  speed?: number
  timestamp?: number
}

// 근접 상태 타입 - object로 변경
export interface ProximityStatus {
  placeId: string
  distance: number
  isNear: boolean
  hasAlerted: boolean
}

// 오디오 상태 타입
export interface AudioState {
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  currentLandmark?: Landmark | null
  progress?: number
}

// 사용자 설정 타입
export interface UserSettings {
  soundEnabled: boolean
  vibrationEnabled: boolean
  proximityDistance: number
  language: 'ko' | 'en'
  darkMode: boolean
  offlineMode: boolean
  autoPlayAudio: boolean
  notifications: {
    proximity: boolean
    audio: boolean
  }
}

// 앱 상태 타입
export interface AppState {
  landmarks: Landmark[]
  selectedLandmark: Landmark | null
  userLocation: UserLocation | null
  settings: UserSettings
  isLoading: boolean
  error: string | null
  proximityStatuses: Map<string, ProximityStatus>
  offlineData: {
    landmarks: Landmark[]
    lastSync: string | null
  }
}

// 앱 액션 타입
export type AppAction =
  | { type: 'SET_LANDMARKS'; payload: Landmark[] }
  | { type: 'SET_SELECTED_LANDMARK'; payload: Landmark | null }
  | { type: 'SET_USER_LOCATION'; payload: UserLocation | null }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<UserSettings> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'UPDATE_PROXIMITY_STATUS'; payload: { landmarkId: string; status: ProximityStatus } }
  | { type: 'SET_OFFLINE_DATA'; payload: { landmarks: Landmark[]; lastSync: string } }
  | { type: 'CLEAR_OFFLINE_DATA' }

// 맵 관련 타입들
export interface MapPosition {
  x: number
  y: number
}

export interface DragState {
  isDragging: boolean
  startX: number
  startY: number
  offsetX: number
  offsetY: number
}

export interface MapState {
  zoom: number
  position: MapPosition
  center?: Location
  selectedLandmarkId?: string | null
}

// 뷰 모드 타입
export type ViewMode = 'map' | 'list'