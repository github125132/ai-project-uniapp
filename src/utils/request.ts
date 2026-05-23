import { appConfig } from '@/config/app'
import type { CommonResult, LoginToken, RequestOptions } from '@/types/api'
import { removeStorage, setStorage, storageKeys, getStorage } from './storage'
import { toast } from './feedback'
import { withQuery } from './url'

const SUCCESS_CODE = 0
const UNAUTHORIZED_CODE = 401
const DEFAULT_TIMEOUT = 30000

let refreshingPromise: Promise<LoginToken> | null = null

function getAccessToken() {
  return getStorage<string>(storageKeys.accessToken, '')
}

function getRefreshToken() {
  return getStorage<string>(storageKeys.refreshToken, '')
}

function saveToken(token: LoginToken) {
  setStorage(storageKeys.accessToken, token.accessToken)
  setStorage(storageKeys.refreshToken, token.refreshToken)
  setStorage(storageKeys.tokenExpiresTime, token.expiresTime)
}

function clearToken() {
  removeStorage(storageKeys.accessToken)
  removeStorage(storageKeys.refreshToken)
  removeStorage(storageKeys.tokenExpiresTime)
}

function buildUrl(url: string, params?: RequestOptions['params']) {
  const normalizedUrl = url.startsWith('http') ? url : `${appConfig.apiBaseUrl}${url}`
  return withQuery(normalizedUrl, params)
}

function buildHeader(header?: Record<string, string>) {
  const nextHeader: Record<string, string> = {
    ...header
  }
  const accessToken = getAccessToken()

  if (accessToken) {
    nextHeader.Authorization = `Bearer ${accessToken}`
  }
  if (appConfig.tenantEnable && appConfig.tenantId) {
    nextHeader['tenant-id'] = appConfig.tenantId
  }
  return nextHeader
}

function rawRequest<T>(options: RequestOptions): Promise<CommonResult<T>> {
  return new Promise((resolve, reject) => {
    uni.request({
      url: buildUrl(options.url, options.params),
      method: options.method || 'GET',
      data: options.data as UniApp.RequestOptions['data'],
      header: buildHeader(options.header),
      timeout: options.timeout || DEFAULT_TIMEOUT,
      success: (res) => resolve(res.data as CommonResult<T>),
      fail: reject
    })
  })
}

async function refreshAccessToken() {
  const refreshToken = getRefreshToken()
  if (!refreshToken) {
    throw new Error('缺少刷新令牌')
  }

  if (!refreshingPromise) {
    refreshingPromise = rawRequest<LoginToken>({
      url: '/member/auth/refresh-token',
      method: 'POST',
      params: {
        refreshToken
      },
      showError: false,
      retryOnUnauthorized: false
    })
      .then((token) => {
        if (token.code !== SUCCESS_CODE) {
          throw new Error(token.msg || '登录已过期')
        }
        saveToken(token.data)
        return token.data
      })
      .finally(() => {
        refreshingPromise = null
      })
  }
  return refreshingPromise
}

export async function request<T = unknown, D = unknown>(options: RequestOptions<D>): Promise<T> {
  const showError = options.showError !== false
  const retryOnUnauthorized = options.retryOnUnauthorized !== false

  try {
    const result = await rawRequest<T>(options)
    if (result.code === SUCCESS_CODE) {
      return result.data
    }

    if (result.code === UNAUTHORIZED_CODE && retryOnUnauthorized) {
      try {
        await refreshAccessToken()
        const retryResult = await rawRequest<T>({
          ...options,
          retryOnUnauthorized: false
        })
        if (retryResult.code === SUCCESS_CODE) {
          return retryResult.data
        }
        throw new Error(retryResult.msg || '请求失败')
      } catch (error) {
        clearToken()
        uni.reLaunch({ url: '/pages/login/index' })
        throw error
      }
    }

    throw new Error(result.msg || '请求失败')
  } catch (error) {
    if (showError) {
      toast(error instanceof Error ? error.message : '网络异常，请稍后重试')
    }
    throw error
  }
}

export const http = {
  get: <T>(url: string, params?: RequestOptions['params'], options?: Partial<RequestOptions>) =>
    request<T>({ url, params, method: 'GET', ...options }),
  post: <T, D = unknown>(url: string, data?: D, options?: Partial<RequestOptions<D>>) =>
    request<T, D>({ url, data, method: 'POST', ...options }),
  put: <T, D = unknown>(url: string, data?: D, options?: Partial<RequestOptions<D>>) =>
    request<T, D>({ url, data, method: 'PUT', ...options }),
  delete: <T>(url: string, params?: RequestOptions['params'], options?: Partial<RequestOptions>) =>
    request<T>({ url, params, method: 'DELETE', ...options })
}
