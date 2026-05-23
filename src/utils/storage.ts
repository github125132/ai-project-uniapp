export const storageKeys = {
  accessToken: 'gap.accessToken',
  refreshToken: 'gap.refreshToken',
  tokenExpiresTime: 'gap.tokenExpiresTime',
  userInfo: 'gap.userInfo',
  tenantId: 'gap.tenantId',
  dictPrefix: 'gap.dict.'
} as const

export function getStorage<T>(key: string, fallback?: T): T | undefined {
  try {
    const value = uni.getStorageSync(key)
    return value === '' || value === null || value === undefined ? fallback : (value as T)
  } catch {
    return fallback
  }
}

export function setStorage<T>(key: string, value: T) {
  uni.setStorageSync(key, value)
}

export function removeStorage(key: string) {
  uni.removeStorageSync(key)
}
