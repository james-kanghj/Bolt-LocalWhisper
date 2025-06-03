/**
 * Format distance for display
 * @param meters - Distance in meters
 * @returns Formatted distance string
 */
export const formatDistance = (meters: number): string => {
  if (meters < 1000) {
    return `${Math.round(meters)}m`
  }
  return `${(meters / 1000).toFixed(1)}km`
}

/**
 * Get emoji for landmark category
 * @param category - Landmark category
 * @returns Emoji string
 */
export const getCategoryEmoji = (category: string): string => {
  const emojis: { [key: string]: string } = {
    '궁궐': '🏯',
    '랜드마크': '🗼',
    '종교건축': '⛪',
    '박물관': '🏛️',
    '시장': '🏪'
  }
  return emojis[category] || '📍'
}