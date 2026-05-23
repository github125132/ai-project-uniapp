import { defineStore } from 'pinia'
import { logoutApi, sendSmsCodeApi, smsLoginApi } from '@/api/member/auth'
import { getUserInfoApi } from '@/api/member/user'
import type { LoginToken, MemberUserInfo } from '@/types/api'
import { getStorage, removeStorage, setStorage, storageKeys } from '@/utils/storage'
import { useWebSocketStore } from './websocket'

interface AuthState {
  accessToken: string
  refreshToken: string
  expiresTime: string
  userInfo: MemberUserInfo | null
  bootstrapped: boolean
}

function persistToken(token: LoginToken) {
  setStorage(storageKeys.accessToken, token.accessToken)
  setStorage(storageKeys.refreshToken, token.refreshToken)
  setStorage(storageKeys.tokenExpiresTime, token.expiresTime)
}

function clearPersistedAuth() {
  removeStorage(storageKeys.accessToken)
  removeStorage(storageKeys.refreshToken)
  removeStorage(storageKeys.tokenExpiresTime)
  removeStorage(storageKeys.userInfo)
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    accessToken: getStorage<string>(storageKeys.accessToken, '') || '',
    refreshToken: getStorage<string>(storageKeys.refreshToken, '') || '',
    expiresTime: getStorage<string>(storageKeys.tokenExpiresTime, '') || '',
    userInfo: getStorage<MemberUserInfo | null>(storageKeys.userInfo, null) || null,
    bootstrapped: false
  }),
  getters: {
    isLogin: (state) => Boolean(state.accessToken)
  },
  actions: {
    async bootstrap() {
      if (!this.accessToken) {
        this.bootstrapped = true
        return
      }

      try {
        await this.fetchUserInfo()
        useWebSocketStore().connect()
      } catch {
        this.clearAuth()
      } finally {
        this.bootstrapped = true
      }
    },
    sendSmsCode(mobile: string) {
      return sendSmsCodeApi(mobile)
    },
    async smsLogin(mobile: string, code: string) {
      const token = await smsLoginApi({ mobile, code })
      this.setToken(token)
      await this.fetchUserInfo()
      useWebSocketStore().connect()
    },
    setToken(token: LoginToken) {
      this.accessToken = token.accessToken
      this.refreshToken = token.refreshToken
      this.expiresTime = token.expiresTime
      persistToken(token)
    },
    async fetchUserInfo() {
      const userInfo = await getUserInfoApi()
      this.userInfo = userInfo
      setStorage(storageKeys.userInfo, userInfo)
      return userInfo
    },
    async logout() {
      try {
        if (this.accessToken) {
          await logoutApi()
        }
      } finally {
        useWebSocketStore().disconnect()
        this.clearAuth()
        uni.reLaunch({ url: '/pages/login/index' })
      }
    },
    clearAuth() {
      this.accessToken = ''
      this.refreshToken = ''
      this.expiresTime = ''
      this.userInfo = null
      clearPersistedAuth()
    }
  }
})
