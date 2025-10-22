// src/utils/logger.ts

/**
 * 개발 환경에서만 동작하는 로깅 유틸리티
 * 프로덕션 빌드에서는 자동으로 비활성화됨
 */

const isDev = import.meta.env.DEV

export const logger = {
  log: (...args: unknown[]): void => {
    if (isDev) {
      console.log(...args)
    }
  },

  error: (...args: unknown[]): void => {
    if (isDev) {
      console.error(...args)
    }
  },

  warn: (...args: unknown[]): void => {
    if (isDev) {
      console.warn(...args)
    }
  },

  info: (...args: unknown[]): void => {
    if (isDev) {
      console.info(...args)
    }
  },

  debug: (...args: unknown[]): void => {
    if (isDev) {
      console.debug(...args)
    }
  }
}

export default logger
