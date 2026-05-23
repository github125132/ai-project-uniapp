<template>
  <view class="page page-safe">
    <view class="top">
      <view>
        <view class="top__hello">您好，{{ userName }}</view>
        <view class="top__desc">{{ app.shortName }}移动工作台</view>
      </view>
      <view class="top__status">
        <view class="status-dot" />
        <text>{{ websocket.connected ? '在线' : '离线' }}</text>
      </view>
    </view>

    <view class="overview card">
      <view class="overview__title">{{ app.name }}</view>
      <view class="overview__desc">围绕基地现场操作、证据留痕和GAP合规闭环沉淀移动能力</view>
    </view>

    <view class="section">
      <view class="section-title">常用功能</view>
      <view class="quick gap-grid">
        <view v-for="item in quickActions" :key="item.title" class="quick__item" @click="item.onClick">
          <view class="gap-icon-box">{{ item.icon }}</view>
          <view class="quick__title">{{ item.title }}</view>
        </view>
      </view>
    </view>

    <view class="section card todo">
      <view class="todo__header">
        <view class="section-title">待办提醒</view>
        <view class="section-subtitle">0项</view>
      </view>
      <AppEmpty title="暂无待办" description="业务模块接入后将在这里展示现场任务" />
    </view>

    <wd-toast />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppEmpty from '@/components/AppEmpty.vue'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import { useWebSocketStore } from '@/stores/websocket'
import { chooseAndUploadImage, getLocation, scanCode } from '@/utils/field'
import { toast } from '@/utils/feedback'

const app = useAppStore()
const auth = useAuthStore()
const websocket = useWebSocketStore()

const userName = computed(() => auth.userInfo?.nickname || auth.userInfo?.mobile || '现场人员')

const quickActions = [
  {
    title: '扫码',
    icon: '扫',
    async onClick() {
      const result = await scanCode()
      toast(result || '扫码完成')
    }
  },
  {
    title: '拍照',
    icon: '拍',
    async onClick() {
      const url = await chooseAndUploadImage()
      toast(url ? '上传成功' : '上传完成', 'success')
    }
  },
  {
    title: '定位',
    icon: '位',
    async onClick() {
      const location = await getLocation()
      toast(`${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`)
    }
  },
  {
    title: '消息',
    icon: '讯',
    onClick() {
      websocket.send({ type: 'mobile_ping', content: Date.now() })
      toast(websocket.connected ? '已发送心跳消息' : 'WebSocket未连接')
    }
  }
]
</script>

<style lang="scss" scoped>
.top {
  display: flex;
  align-items: center;
  justify-content: space-between;

  &__hello {
    color: $color-text;
    font-size: 38rpx;
    font-weight: 800;
  }

  &__desc {
    margin-top: 8rpx;
    color: $color-text-secondary;
    font-size: 24rpx;
  }

  &__status {
    display: flex;
    align-items: center;
    gap: 10rpx;
    padding: 12rpx 18rpx;
    border-radius: 999rpx;
    background: $color-white;
    color: $color-text-secondary;
    font-size: 24rpx;
  }
}

.overview {
  margin-top: 32rpx;
  padding: 32rpx;
  background:
    linear-gradient(135deg, rgba(23, 138, 85, 0.14), rgba(37, 99, 235, 0.08)),
    $color-white;

  &__title {
    color: $color-text;
    font-size: 34rpx;
    font-weight: 800;
    line-height: 46rpx;
  }

  &__desc {
    margin-top: 14rpx;
    color: $color-text-secondary;
    font-size: 24rpx;
    line-height: 38rpx;
  }
}

.quick {
  margin-top: 22rpx;

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12rpx;
  }

  &__title {
    color: $color-text-secondary;
    font-size: 24rpx;
  }
}

.todo {
  padding: 28rpx;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
