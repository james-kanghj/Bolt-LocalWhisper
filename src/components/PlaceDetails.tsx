import React from 'react'
import { Place } from '../types'
import { useLocation } from '../contexts/LocationContext'

interface PlaceDetailsProps {
  place: Place
  onClose: () => void
  onStartGuide: () => void
}

const PlaceDetails: React.FC<PlaceDetailsProps> = ({ place, onClose, onStartGuide }) => {
  const { userLocation, getDistance } = useLocation()
  
  const distance = userLocation 
    ? Math.round(getDistance(userLocation.lat, userLocation.lng, place.lat, place.lng))
    : null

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
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div 
        className="bg-white rounded-t-3xl w-full max-h-[80vh] animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle Bar */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>

        {/* Header */}
        <div className="px-6 pb-4 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{place.name}</h2>
              <p className="text-gray-600">{place.nameEn}</p>
            </div>
            {distance !== null && (
              <div className="bg-gray-100 px-3 py-1.5 rounded-full">
                <span className="text-sm font-medium text-gray-700">{distance}m</span>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-4 overflow-y-auto max-h-[50vh]">
          {/* Category Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">{getEmoji(place.category)}</span>
            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
              {place.category}
            </span>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">소개</h3>
            <p className="text-gray-700 leading-relaxed">
              {place.description}
            </p>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm text-gray-600">위치</span>
              </div>
              <p className="text-sm font-medium text-gray-900">
                {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-gray-600">가이드</span>
              </div>
              <p className="text-sm font-medium text-gray-900">
                음성 가이드 제공
              </p>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              방문 팁
            </h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• 가까이 가면 자동으로 알림을 받을 수 있어요</li>
              <li>• 오디오 가이드로 자세한 설명을 들어보세요</li>
              <li>• 오프라인에서도 이용 가능합니다</li>
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            닫기
          </button>
          <button
            onClick={onStartGuide}
            className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            오디오 가이드 듣기
          </button>
        </div>
      </div>
    </div>
  )
}

export default PlaceDetails