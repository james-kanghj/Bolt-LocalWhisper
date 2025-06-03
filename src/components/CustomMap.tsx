// src/components/CustomMap.tsx - 수정된 버전

import React, { useRef, useState } from 'react'
import { Landmark, Location } from '../types'
import { useDrag } from '../hooks/useDrag'
import ZoomControls from './ZoomControls'

interface CustomMapProps {
  landmarks: Landmark[]
  userLocation: Location | null
  selectedLandmark: Landmark | null
  onLandmarkSelect: (landmark: Landmark) => void
  onClose: () => void
}

// 거리 계산 함수 (Haversine formula)
const calculateDistance = (loc1: Location, loc2: Location): number => {
  const R = 6371 // 지구 반지름 (km)
  const dLat = (loc2.lat - loc1.lat) * Math.PI / 180
  const dLon = (loc2.lng - loc1.lng) * Math.PI / 180
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

const CustomMap: React.FC<CustomMapProps> = ({
  landmarks,
  userLocation,
  selectedLandmark,
  onLandmarkSelect,
  onClose
}: CustomMapProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(14)
  const { position, isDragging, resetPosition } = useDrag({
    containerRef: mapContainerRef,
    initialPosition: { x: 0, y: 0 }
  })

  // 지도 중심점 (서울)
  const mapCenter = userLocation || { lat: 37.5665, lng: 126.9780 }
  
  // 위도/경도를 픽셀 좌표로 변환
  const latLngToPixel = (lat: number, lng: number) => {
    const scale = Math.pow(2, zoom)
    const worldWidth = 256 * scale
    
    // 메르카토르 투영
    const x = ((lng + 180) / 360) * worldWidth
    const latRad = (lat * Math.PI) / 180
    const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2))
    const y = (worldWidth / 2) - (worldWidth * mercN) / (2 * Math.PI)
    
    // 중심점 계산
    const centerX = ((mapCenter.lng + 180) / 360) * worldWidth
    const centerLatRad = (mapCenter.lat * Math.PI) / 180
    const centerMercN = Math.log(Math.tan(Math.PI / 4 + centerLatRad / 2))
    const centerY = (worldWidth / 2) - (worldWidth * centerMercN) / (2 * Math.PI)
    
    const containerWidth = mapContainerRef.current?.clientWidth || 800
    const containerHeight = mapContainerRef.current?.clientHeight || 600
    
    return {
      x: x - centerX + containerWidth / 2,
      y: y - centerY + containerHeight / 2
    }
  }

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 1, 18))
  }

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 1, 10))
  }

  const handleReset = () => {
    setZoom(14)
    resetPosition()
  }

  // OpenStreetMap 타일 URL
  const getTileUrl = (x: number, y: number, z: number) => {
    const maxTile = Math.pow(2, z)
    const tileX = ((x % maxTile) + maxTile) % maxTile
    return `https://tile.openstreetmap.org/${z}/${tileX}/${y}.png`
  }

  // 현재 보이는 영역의 타일 계산
  const getTiles = () => {
    const tiles = []
    const tileSize = 256
    const scale = Math.pow(2, zoom)
    
    const containerWidth = mapContainerRef.current?.clientWidth || 800
    const containerHeight = mapContainerRef.current?.clientHeight || 600
    
    // 드래그로 인한 픽셀 오프셋을 타일 좌표로 변환
    const dragOffsetX = -position.x / tileSize
    const dragOffsetY = -position.y / tileSize
    
    const centerTileX = Math.floor(((mapCenter.lng + 180) / 360) * scale) + dragOffsetX
    const centerTileY = Math.floor(((1 - Math.log(Math.tan((mapCenter.lat * Math.PI) / 180) + 1 / Math.cos((mapCenter.lat * Math.PI) / 180)) / Math.PI) / 2) * scale) + dragOffsetY
    
    const tilesX = Math.ceil(containerWidth / tileSize) + 4
    const tilesY = Math.ceil(containerHeight / tileSize) + 4
    
    for (let x = -Math.ceil(tilesX / 2); x <= Math.ceil(tilesX / 2); x++) {
      for (let y = -Math.ceil(tilesY / 2); y <= Math.ceil(tilesY / 2); y++) {
        const tileX = Math.floor(centerTileX + x)
        const tileY = Math.floor(centerTileY + y)
        
        const maxTileY = Math.pow(2, zoom)
        if (tileY < 0 || tileY >= maxTileY) continue
        
        tiles.push({
          x: tileX,
          y: tileY,
          key: `${zoom}-${tileX}-${tileY}`,
          style: {
            position: 'absolute' as const,
            left: `${(tileX - centerTileX) * tileSize + containerWidth / 2 - tileSize / 2 + (position.x % tileSize)}px`,
            top: `${(tileY - centerTileY) * tileSize + containerHeight / 2 - tileSize / 2 + (position.y % tileSize)}px`,
            width: `${tileSize}px`,
            height: `${tileSize}px`
          }
        })
      }
    }
    
    return tiles
  }

  // 디버깅을 위한 콘솔 로그
  console.log('Map render:', {
    landmarks: landmarks.length,
    userLocation,
    selectedLandmark: selectedLandmark?.id,
    position,
    zoom
  })

  return (
    <div 
      ref={mapContainerRef}
      style={{ 
        flex: 1, 
        position: 'relative', 
        overflow: 'hidden', 
        backgroundColor: '#f3f4f6',
        cursor: isDragging ? 'grabbing' : 'grab',
        width: '100%',
        height: '100%',
        minHeight: '500px'
      }}
    >
      {/* OpenStreetMap 타일 레이어 */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none' // 타일이 클릭을 막지 않도록
      }}>
        {getTiles().map((tile) => (
          <img
            key={tile.key}
            src={getTileUrl(tile.x, tile.y, zoom)}
            alt=""
            style={{
              ...tile.style,
              userSelect: 'none',
              opacity: 1,
              transition: 'opacity 0.2s'
            }}
            draggable={false}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.opacity = '0'
            }}
          />
        ))}
      </div>

      {/* 마커와 오버레이 레이어 */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: isDragging ? 'none' : 'transform 0.3s ease',
        pointerEvents: 'none' // 컨테이너는 이벤트 무시
      }}>
        {/* 랜드마크 마커 */}
        {landmarks.map((landmark) => {
          if (!landmark.coordinates) {
            console.log(`Landmark ${landmark.id} has no coordinates`)
            return null
          }
          
          const pixelPos = latLngToPixel(landmark.coordinates.lat, landmark.coordinates.lng)
          const landmarkLocation: Location = { lat: landmark.coordinates.lat, lng: landmark.coordinates.lng }
          const distance = userLocation ? calculateDistance(userLocation, landmarkLocation) : null
          
          console.log(`Landmark ${landmark.id} at pixel:`, pixelPos)
          
          return (
            <div
              key={landmark.id}
              onClick={(e) => {
                e.stopPropagation()
                console.log('Landmark clicked:', landmark.id)
                onLandmarkSelect(landmark)
              }}
              style={{
                position: 'absolute',
                left: `${pixelPos.x}px`,
                top: `${pixelPos.y}px`,
                transform: 'translate(-50%, -100%)',
                cursor: 'pointer',
                zIndex: 10,
                pointerEvents: 'auto' // 마커는 클릭 가능
              }}
            >
              {/* 마커 핀 */}
              <div style={{
                position: 'relative',
                width: '40px',
                height: '50px'
              }}>
                <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
                  <path 
                    d="M20 0C8.95 0 0 8.95 0 20C0 35 20 50 20 50S40 35 40 20C40 8.95 31.05 0 20 0Z" 
                    fill={selectedLandmark?.id === landmark.id ? '#3b82f6' : '#ef4444'}
                  />
                  <circle cx="20" cy="20" r="12" fill="white"/>
                </svg>
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: '20px',
                  pointerEvents: 'none'
                }}>
                  {landmark.emoji}
                </div>
              </div>
              
              {/* 랜드마크 이름 (디버깅용) */}
              <div style={{
                position: 'absolute',
                bottom: '-25px',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                color: 'white',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '10px',
                whiteSpace: 'nowrap',
                pointerEvents: 'none'
              }}>
                {landmark.name}
              </div>
              
              {/* 거리 표시 */}
              {distance && distance < 1 && (
                <div style={{
                  position: 'absolute',
                  bottom: '-40px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none'
                }}>
                  {distance < 0.1 ? `${Math.round(distance * 1000)}m` : `${distance.toFixed(1)}km`}
                </div>
              )}
            </div>
          )
        })}

        {/* 사용자 위치 */}
        {userLocation && (
          <div style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 20,
            pointerEvents: 'none'
          }}>
            {/* 정확도 범위 */}
            <div style={{
              position: 'absolute',
              width: '60px',
              height: '60px',
              backgroundColor: 'rgba(16, 185, 129, 0.2)',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              animation: 'pulse 2s infinite'
            }} />
            
            {/* 위치 점 */}
            <div style={{
              width: '20px',
              height: '20px',
              backgroundColor: '#10b981',
              borderRadius: '50%',
              border: '3px solid #fff',
              boxShadow: '0 2px 8px rgba(16, 185, 129, 0.5)',
              transform: 'translate(-50%, -50%)'
            }} />
          </div>
        )}
      </div>

      {/* UI 컨트롤들 - 나머지 코드는 동일 */}
      <ZoomControls
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onReset={handleReset}
      />

      {/* 현재 위치로 이동 버튼 */}
      {userLocation && (
        <button
          onClick={() => {
            resetPosition()
          }}
          style={{
            position: 'absolute',
            bottom: '120px',
            right: '1rem',
            width: '48px',
            height: '48px',
            backgroundColor: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            fontSize: '20px'
          }}
          title="현재 위치로 이동"
        >
          📍
        </button>
      )}

      {/* Selected Landmark Info */}
      {selectedLandmark && selectedLandmark.coordinates && (
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          left: '1rem',
          right: '1rem',
          backgroundColor: '#ffffff',
          borderRadius: '1rem',
          padding: '1rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb',
          zIndex: 50
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{selectedLandmark.emoji}</span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1f2937' }}>{selectedLandmark.name}</h3>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.75rem' }}>
                {selectedLandmark.description}
              </p>
              {userLocation && (
                <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.75rem' }}>
                  거리: {calculateDistance(userLocation, { 
                    lat: selectedLandmark.coordinates.lat, 
                    lng: selectedLandmark.coordinates.lng 
                  }).toFixed(1)}km
                </p>
              )}
              <button style={{
                backgroundColor: '#3b82f6',
                color: '#fff',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}>
                🎧 오디오 가이드 듣기
              </button>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onClose()
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#6b7280',
                fontSize: '1.5rem',
                cursor: 'pointer',
                padding: '0.25rem'
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* CSS 애니메이션 */}
      <style>{`
        @keyframes pulse {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
          }
        }
      `}</style>

      {/* OpenStreetMap 저작권 표시 */}
      <div style={{
        position: 'absolute',
        bottom: '0',
        right: '0',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        padding: '2px 5px',
        fontSize: '10px',
        color: '#666',
        zIndex: 100
      }}>
        © OpenStreetMap
      </div>
    </div>
  )
}

export default CustomMap