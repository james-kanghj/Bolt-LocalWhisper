// src/data/landmarks.ts

import { Landmark } from '../types'

export const SEOUL_LANDMARKS: Landmark[] = [
  {
    id: '1',
    name: '경복궁',
    nameEn: 'Gyeongbokgung Palace',
    lat: 37.5796,
    lng: 126.9770,
    description: '조선 왕조의 법궁으로, 1395년에 창건되었습니다.',
    emoji: '🏯',
    category: '궁궐',
    audioUrl: '/audio/gyeongbokgung.mp3',
    radius: 100
  },
  {
    id: '2', 
    name: 'N서울타워',
    nameEn: 'N Seoul Tower',
    lat: 37.5512,
    lng: 126.9882,
    description: '남산 정상에 위치한 서울의 대표적인 랜드마크입니다.',
    emoji: '🗼',
    category: '랜드마크',
    audioUrl: '/audio/nseoultower.mp3',
    radius: 100
  },
  {
    id: '3',
    name: '명동성당',
    nameEn: 'Myeongdong Cathedral',
    lat: 37.5633,
    lng: 126.9872,
    description: '1898년에 완공된 한국 최초의 고딕 양식 성당입니다.',
    emoji: '⛪',
    category: '종교건축',
    audioUrl: '/audio/myeongdong.mp3',
    radius: 100
  },
  {
    id: '4',
    name: '북촌한옥마을',
    nameEn: 'Bukchon Hanok Village',
    lat: 37.5825,
    lng: 126.9831,
    description: '전통 한옥들이 보존된 서울의 대표적인 전통 마을입니다.',
    emoji: '🏘️',
    category: '문화재',
    audioUrl: '/audio/bukchon.mp3',
    radius: 100
  },
  {
    id: '5',
    name: '남대문시장',
    nameEn: 'Namdaemun Market',
    lat: 37.5590,
    lng: 126.9778,
    description: '600년 역사를 자랑하는 한국 최대 규모의 전통시장입니다.',
    emoji: '🏪',
    category: '시장',
    audioUrl: '/audio/namdaemun.mp3',
    radius: 100
  }
]

// landmarks export 추가 (별칭)
export const landmarks = SEOUL_LANDMARKS