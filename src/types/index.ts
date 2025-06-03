export interface Location {
  lat: number
  lng: number
}

export interface Landmark {
  id: string
  name: string
  lat: number
  lng: number
  description: string
  emoji: string
}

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
}

export type ViewMode = 'map' | 'list'