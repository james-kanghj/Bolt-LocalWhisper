// src/constants/map.ts

/**
 * 지도 관련 상수 정의
 */

// 지구 반지름 (km) - Haversine 거리 계산에 사용
export const EARTH_RADIUS_KM = 6371

// 지도 줌 레벨
export const DEFAULT_ZOOM_LEVEL = 14
export const MIN_ZOOM_LEVEL = 10
export const MAX_ZOOM_LEVEL = 18

// 타일 설정
export const TILE_SIZE = 256

// 서울 기본 중심 좌표
export const SEOUL_CENTER = {
  lat: 37.5665,
  lng: 126.9780
}

// 근접 거리 임계값 (km)
export const PROXIMITY_THRESHOLD_KM = 0.1 // 100m

// 위치 추적 옵션
export const GEOLOCATION_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 0
}
