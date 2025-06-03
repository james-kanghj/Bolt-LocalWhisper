import React from 'react'

const BasicMapBackground: React.FC = () => {
  return (
    <>
      {/* 1. 기본 배경색 */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: '#1a1f2e',
        zIndex: 0
      }} />

      {/* 2. 격자 패턴 */}
      <svg 
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          zIndex: 1
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path 
              d="M 50 0 L 0 0 0 50" 
              fill="none" 
              stroke="rgba(255,255,255,0.05)" 
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* 3. 강 표현 */}
      <svg 
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          zIndex: 2
        }}
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
      >
        <path 
          d="M 0,50 Q 25,45 50,50 T 100,55" 
          stroke="#3b82f6" 
          strokeWidth="2" 
          fill="none" 
          opacity="0.3"
        />
      </svg>

      {/* 4. 그라디언트 효과 */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
        zIndex: 3
      }} />

      {/* 5. SEOUL 텍스트 */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: '5rem',
        fontWeight: '900',
        color: 'rgba(255,255,255,0.03)',
        letterSpacing: '2rem',
        userSelect: 'none',
        zIndex: 4
      }}>
        SEOUL
      </div>
    </>
  )
}

export default BasicMapBackground