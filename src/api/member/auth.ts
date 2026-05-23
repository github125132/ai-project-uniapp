import { SMS_LOGIN_SCENE } from '@/config/app'
import type { LoginToken } from '@/types/api'
import { http } from '@/utils/request'

export interface SmsLoginReq {
  mobile: string
  code: string
}

export function sendSmsCodeApi(mobile: string) {
  return http.post<boolean>(
    '/member/auth/send-sms-code',
    {
      mobile,
      scene: SMS_LOGIN_SCENE
    },
    {
      retryOnUnauthorized: false
    }
  )
}

export function smsLoginApi(data: SmsLoginReq) {
  return http.post<LoginToken, SmsLoginReq>('/member/auth/sms-login', data, {
    retryOnUnauthorized: false
  })
}

export function logoutApi() {
  return http.post<boolean>('/member/auth/logout', undefined, {
    showError: false,
    retryOnUnauthorized: false
  })
}

export function refreshTokenApi(refreshToken: string) {
  return http.post<LoginToken>('/member/auth/refresh-token', undefined, {
    params: {
      refreshToken
    },
    showError: false,
    retryOnUnauthorized: false
  })
}
