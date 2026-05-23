import { defineStore } from 'pinia'
import { appConfig } from '@/config/app'

export const useAppStore = defineStore('app', {
  state: () => ({
    name: appConfig.name,
    shortName: appConfig.shortName,
    env: appConfig.env,
    theme: appConfig.theme,
    version: '0.1.0'
  })
})
