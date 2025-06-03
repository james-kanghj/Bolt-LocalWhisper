// src/services/publicDataService.ts

import { Landmark } from '../types'

export class KoreaTourAPIService {
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async searchNearbyAttractions(
    lat: number,
    lng: number,
    radius: number
  ): Promise<Landmark[]> {
    // 한국관광공사 API를 사용한 주변 관광지 검색
    console.log('Searching nearby attractions:', { lat, lng, radius, apiKey: this.apiKey })
    // TODO: 실제 API 호출 구현
    return []
  }

  async searchByKeyword(keyword: string): Promise<Landmark[]> {
    // 키워드 기반 검색
    console.log('Searching by keyword:', keyword, 'with API key:', this.apiKey)
    // TODO: 실제 API 호출 구현
    return []
  }
}