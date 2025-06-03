import { Landmark } from '../types'

// 한국관광공사 Tour API
export class KoreaTourAPIService {
  private apiKey: string
  private baseUrl = 'https://apis.data.go.kr/B551011/KorService1'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  // 위치 기반 관광정보 조회
  async searchNearbyAttractions(
    lat: number,
    lng: number,
    radius: number = 1000
  ): Promise<Landmark[]> {
    const params = new URLSearchParams({
      serviceKey: this.apiKey,
      MobileOS: 'WEB',
      MobileApp: 'LocalWhisper',
      _type: 'json',
      mapX: lng.toString(),
      mapY: lat.toString(),
      radius: radius.toString(),
      numOfRows: '20',
      pageNo: '1'
    })

    try {
      const response = await fetch(
        `${this.baseUrl}/locationBasedList1?${params}`
      )
      const data = await response.json()

      if (data.response.body.items) {
        return data.response.body.items.item.map((item: any) => ({
          id: item.contentid,
          name: item.title,
          lat: parseFloat(item.mapy),
          lng: parseFloat(item.mapx),
          description: item.addr1 || '',
          emoji: this.getCategoryEmoji(item.contenttypeid),
          category: this.getCategoryName(item.contenttypeid),
          image: item.firstimage,
          tel: item.tel
        }))
      }
      return []
    } catch (error) {
      console.error('Tour API Error:', error)
      return []
    }
  }

  // 키워드 검색
  async searchByKeyword(keyword: string): Promise<Landmark[]> {
    const params = new URLSearchParams({
      serviceKey: this.apiKey,
      MobileOS: 'WEB',
      MobileApp: 'LocalWhisper',
      _type: 'json',
      keyword: keyword,
      numOfRows: '20',
      pageNo: '1'
    })

    try {
      const response = await fetch(
        `${this.baseUrl}/searchKeyword1?${params}`
      )
      const data = await response.json()

      if (data.response.body.items) {
        return data.response.body.items.item.map((item: any) => ({
          id: item.contentid,
          name: item.title,
          lat: parseFloat(item.mapy),
          lng: parseFloat(item.mapx),
          description: item.addr1 || '',
          emoji: this.getCategoryEmoji(item.contenttypeid),
          category: this.getCategoryName(item.contenttypeid),
          image: item.firstimage
        }))
      }
      return []
    } catch (error) {
      console.error('Tour API Error:', error)
      return []
    }
  }

  // 카테고리별 이모지
  private getCategoryEmoji(typeId: string): string {
    const typeMap: { [key: string]: string } = {
      '12': '🏛️', // 관광지
      '14': '🎭', // 문화시설
      '15': '🎉', // 축제/행사
      '25': '🚶', // 여행코스
      '28': '⚽', // 레포츠
      '32': '🏨', // 숙박
      '38': '🛍️', // 쇼핑
      '39': '🍽️'  // 음식
    }
    return typeMap[typeId] || '📍'
  }

  // 카테고리 이름
  private getCategoryName(typeId: string): string {
    const typeMap: { [key: string]: string } = {
      '12': '관광지',
      '14': '문화시설',
      '15': '축제/행사',
      '25': '여행코스',
      '28': '레포츠',
      '32': '숙박',
      '38': '쇼핑',
      '39': '음식'
    }
    return typeMap[typeId] || '기타'
  }
}

// 서울시 열린데이터 광장 API
export class SeoulOpenAPIService {
  private apiKey: string
  private baseUrl = 'http://openapi.seoul.go.kr:8088'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  // 서울시 문화시설 정보
  async getCulturalFacilities(): Promise<Landmark[]> {
    const url = `${this.baseUrl}/${this.apiKey}/json/SebcCulturalFacilitiesKor/1/50/`

    try {
      const response = await fetch(url)
      const data = await response.json()

      if (data.SebcCulturalFacilitiesKor?.row) {
        return data.SebcCulturalFacilitiesKor.row.map((item: any) => ({
          id: item.MAIN_KEY,
          name: item.FAC_NAME,
          lat: parseFloat(item.Y_COORD),
          lng: parseFloat(item.X_COORD),
          description: item.FAC_DESC || item.ADDR || '',
          emoji: '🏛️',
          category: item.SUBJCODE || '문화시설',
          tel: item.PHNE,
          homepage: item.HOMEPAGE
        }))
      }
      return []
    } catch (error) {
      console.error('Seoul API Error:', error)
      return []
    }
  }

  // 서울시 관광명소 정보
  async getTouristAttractions(): Promise<Landmark[]> {
    // 여러 API 엔드포인트 활용 가능
    // - 서울시 주요 관광명소 정보
    // - 서울시 문화재 정보
    // - 서울시 공원 정보 등
    return []
  }
}