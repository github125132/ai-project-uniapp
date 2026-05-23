import { defineStore } from 'pinia'
import { getUserInfoApi } from '@/api/member/user'
import type { MemberUserInfo } from '@/types/api'
import { setStorage, storageKeys } from '@/utils/storage'

interface UserState {
  info: MemberUserInfo | null
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    info: null
  }),
  getters: {
    displayName: (state) => state.info?.nickname || state.info?.mobile || '现场人员',
    avatar: (state) => state.info?.avatar || ''
  },
  actions: {
    async refresh() {
      const info = await getUserInfoApi()
      this.info = info
      setStorage(storageKeys.userInfo, info)
      return info
    },
    setInfo(info: MemberUserInfo | null) {
      this.info = info
    }
  }
})
