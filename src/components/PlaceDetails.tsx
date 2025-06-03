// src/components/PlaceDetails.tsx

import { Landmark } from '../types'

interface PlaceDetailsProps {
  place: Landmark
  onClose: () => void
  onStartGuide: () => void
}

// 기본 PlaceDetails 컴포넌트
export default function PlaceDetails({ place, onClose, onStartGuide }: PlaceDetailsProps) {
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
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-4 overflow-y-auto max-h-[50vh]">
          {/* Category Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">{place.emoji}</span>
            {place.category && (
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                {place.category}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">소개</h3>
            <p className="text-gray-700 leading-relaxed">
              {place.description}
            </p>
          </div>

          {/* Location Info */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="font-semibold text-gray-900 mb-2">위치 정보</h4>
            <p className="text-sm text-gray-600">
              GPS 좌표: {place.lat.toFixed(6)}, {place.lng.toFixed(6)}
            </p>
            {place.address && (
              <p className="text-sm text-gray-600 mt-1">
                주소: {place.address}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <button
            onClick={onStartGuide}
            className="w-full py-3 px-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            오디오 가이드 듣기
          </button>
        </div>
      </div>
    </div>
  )
}