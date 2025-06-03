# LocalWhisper - PWA 여행 가이드 앱 🗺️🎧

GPS 기반 음성 여행 가이드 PWA 앱으로, 사용자가 랜드마크에 가까워지면 자동으로 알림을 보내고 오디오 가이드를 제공합니다.

## 🏆 bolt.new 해커톤 프로젝트

- **해커톤**: bolt.new Hackathon
- **제출 마감**: 2025년 6월 30일
- **목표**: 1M+ 상금 도전

## ✨ 주요 기능

### 1. GPS 위치 추적
- 실시간 사용자 위치 추적
- 고정밀 GPS 모드 지원
- 백그라운드 위치 업데이트

### 2. 근접 알림 시스템
- 랜드마크 100m, 50m, 도착 시 자동 알림
- 진동 및 푸시 알림
- 커스터마이징 가능한 알림 반경

### 3. 음성 가이드
- 장소별 상세 오디오 설명
- 자동 재생 기능
- 오프라인 재생 지원

### 4. PWA 기능
- 오프라인 작동
- 홈 화면 설치
- 푸시 알림
- 백그라운드 동기화

### 5. 여행 일정 관리
- 맞춤형 여행 코스 생성
- 방문 기록 저장
- 소셜 공유 기능

## 🛠️ 기술 스택

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Maps**: Google Maps API
- **PWA**: Workbox + Vite PWA Plugin
- **State Management**: React Context API
- **Speech**: Web Speech API
- **Routing**: React Router v6

## 📦 설치 및 실행

### 사전 요구사항
- Node.js 18+
- npm 또는 yarn
- Google Maps API 키

### 설치 방법

1. 레포지토리 클론
```bash
git clone https://github.com/your-username/localwhisper.git
cd localwhisper
```

2. 의존성 설치
```bash
npm install
```

3. 환경 변수 설정
```bash
cp .env.example .env
```

`.env` 파일을 열어 Google Maps API 키를 입력하세요:
```
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

4. 개발 서버 실행
```bash
npm run dev
```

5. 프로덕션 빌드
```bash
npm run build
npm run preview
```

## 📱 PWA 설치

### Android
1. Chrome 브라우저로 앱 접속
2. 메뉴 > "홈 화면에 추가" 선택

### iOS
1. Safari 브라우저로 앱 접속
2. 공유 버튼 > "홈 화면에 추가" 선택

## 🗺️ 현재 지원 랜드마크 (서울)

- 경복궁
- N서울타워
- 명동성당
- 더 많은 랜드마크 추가 예정...

## 🚀 향후 계획

- [ ] 더 많은 도시 및 랜드마크 추가
- [ ] 다국어 지원 (영어, 중국어, 일본어)
- [ ] AR 네비게이션 기능
- [ ] 사용자 리뷰 및 평점 시스템
- [ ] AI 기반 맞춤형 추천
- [ ] 소셜 기능 (친구와 위치 공유)

## 🤝 기여하기

기여를 환영합니다! PR을 보내주세요.

## 📄 라이선스

MIT License

## 👨‍💻 개발자

- QA Engineer & Full-stack Developer
- 1인 기획, 개발, QA

## 📞 문의

프로젝트 관련 문의사항이 있으시면 이슈를 등록해주세요.