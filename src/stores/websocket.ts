import { defineStore } from 'pinia'
import { appConfig } from '@/config/app'
import { getStorage, storageKeys } from '@/utils/storage'

interface SocketMessage<T = unknown> {
  type: string
  content?: T
}

interface WebSocketState {
  connected: boolean
  connecting: boolean
  manuallyClosed: boolean
  lastMessage: SocketMessage | null
  reconnectCount: number
  socketTask: UniApp.SocketTask | null
  heartbeatTimer: ReturnType<typeof setInterval> | null
  reconnectTimer: ReturnType<typeof setTimeout> | null
}

const HEARTBEAT_INTERVAL = 25000
const MAX_RECONNECT_COUNT = 8

function buildSocketUrl(token: string) {
  const separator = appConfig.wsBaseUrl.includes('?') ? '&' : '?'
  return `${appConfig.wsBaseUrl}${separator}token=${encodeURIComponent(token)}`
}

export const useWebSocketStore = defineStore('websocket', {
  state: (): WebSocketState => ({
    connected: false,
    connecting: false,
    manuallyClosed: false,
    lastMessage: null,
    reconnectCount: 0,
    socketTask: null,
    heartbeatTimer: null,
    reconnectTimer: null
  }),
  actions: {
    connect() {
      const token = getStorage<string>(storageKeys.accessToken, '')
      if (!token || this.connected || this.connecting) return

      this.manuallyClosed = false
      this.connecting = true
      this.socketTask = uni.connectSocket({
        url: buildSocketUrl(token),
        complete: () => undefined
      })

      this.socketTask.onOpen(() => {
        this.connected = true
        this.connecting = false
        this.reconnectCount = 0
        this.startHeartbeat()
      })

      this.socketTask.onMessage((event) => {
        try {
          this.lastMessage = JSON.parse(event.data as string) as SocketMessage
        } catch {
          this.lastMessage = {
            type: 'raw',
            content: event.data
          }
        }
      })

      this.socketTask.onClose(() => {
        this.connected = false
        this.connecting = false
        this.pauseHeartbeat()
        this.scheduleReconnect()
      })

      this.socketTask.onError(() => {
        this.connected = false
        this.connecting = false
        this.pauseHeartbeat()
        this.scheduleReconnect()
      })
    },
    send<T>(message: SocketMessage<T>) {
      if (!this.connected || !this.socketTask) return

      this.socketTask.send({
        data: JSON.stringify(message)
      })
    },
    disconnect() {
      this.manuallyClosed = true
      this.pauseHeartbeat()
      this.clearReconnect()
      if (this.socketTask) {
        this.socketTask.close({})
      }
      this.socketTask = null
      this.connected = false
      this.connecting = false
    },
    startHeartbeat() {
      this.pauseHeartbeat()
      this.heartbeatTimer = setInterval(() => {
        this.send({
          type: 'ping',
          content: Date.now()
        })
      }, HEARTBEAT_INTERVAL)
    },
    pauseHeartbeat() {
      if (this.heartbeatTimer) {
        clearInterval(this.heartbeatTimer)
        this.heartbeatTimer = null
      }
    },
    scheduleReconnect() {
      if (this.manuallyClosed || this.reconnectTimer || this.reconnectCount >= MAX_RECONNECT_COUNT) return

      const delay = Math.min(1000 * 2 ** this.reconnectCount, 30000)
      this.reconnectCount += 1
      this.reconnectTimer = setTimeout(() => {
        this.reconnectTimer = null
        this.connect()
      }, delay)
    },
    clearReconnect() {
      if (this.reconnectTimer) {
        clearTimeout(this.reconnectTimer)
        this.reconnectTimer = null
      }
    }
  }
})
