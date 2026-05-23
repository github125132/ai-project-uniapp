<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { useAuthStore } from '@/stores/auth'
import { useWebSocketStore } from '@/stores/websocket'

onLaunch(() => {
  const authStore = useAuthStore()
  authStore.bootstrap()
})

onShow(() => {
  const authStore = useAuthStore()
  const websocketStore = useWebSocketStore()
  if (authStore.isLogin) {
    websocketStore.connect()
  }
})

onHide(() => {
  const websocketStore = useWebSocketStore()
  websocketStore.pauseHeartbeat()
})
</script>
