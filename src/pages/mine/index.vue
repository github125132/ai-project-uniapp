<template>
  <view class="page page-safe">
    <view class="profile card">
      <image v-if="auth.userInfo?.avatar" class="profile__avatar" :src="auth.userInfo.avatar" mode="aspectFill" />
      <view v-else class="profile__avatar profile__avatar--text">{{ avatarText }}</view>
      <view class="profile__body">
        <view class="profile__name">{{ userName }}</view>
        <view class="profile__mobile">{{ auth.userInfo?.mobile || '未绑定手机号' }}</view>
      </view>
    </view>

    <view class="section card list">
      <view class="list__item">
        <text>项目名称</text>
        <text>{{ app.shortName }}</text>
      </view>
      <view class="list__item">
        <text>运行环境</text>
        <text>{{ app.env }}</text>
      </view>
      <view class="list__item">
        <text>WebSocket</text>
        <text>{{ websocket.connected ? '已连接' : '未连接' }}</text>
      </view>
      <view class="list__item">
        <text>版本号</text>
        <text>{{ app.version }}</text>
      </view>
    </view>

    <view class="section">
      <wd-button block round type="primary" plain @click="refreshUser">刷新用户信息</wd-button>
      <wd-button block round custom-class="logout-button" type="error" @click="handleLogout">退出登录</wd-button>
    </view>

    <wd-message-box />
    <wd-toast />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import { useWebSocketStore } from '@/stores/websocket'
import { confirm, toast } from '@/utils/feedback'

const app = useAppStore()
const auth = useAuthStore()
const websocket = useWebSocketStore()

const userName = computed(() => auth.userInfo?.nickname || auth.userInfo?.mobile || '现场人员')
const avatarText = computed(() => userName.value.slice(0, 1))

async function refreshUser() {
  await auth.fetchUserInfo()
  toast('用户信息已刷新', 'success')
}

async function handleLogout() {
  const ok = await confirm('确定退出当前账号吗？')
  if (!ok) return
  await auth.logout()
}
</script>

<style lang="scss" scoped>
.profile {
  display: flex;
  align-items: center;
  padding: 32rpx;

  &__avatar {
    width: 112rpx;
    height: 112rpx;
    border-radius: 50%;
    background: $color-primary-soft;
  }

  &__avatar--text {
    display: flex;
    align-items: center;
    justify-content: center;
    color: $color-primary;
    font-size: 44rpx;
    font-weight: 800;
  }

  &__body {
    min-width: 0;
    margin-left: 24rpx;
  }

  &__name {
    color: $color-text;
    font-size: 36rpx;
    font-weight: 800;
  }

  &__mobile {
    margin-top: 8rpx;
    color: $color-text-secondary;
    font-size: 24rpx;
  }
}

.list {
  padding: 4rpx 28rpx;

  &__item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 96rpx;
    border-bottom: 1rpx solid $color-border;
    color: $color-text-secondary;
    font-size: 26rpx;

    &:last-child {
      border-bottom: 0;
    }

    text:last-child {
      color: $color-text;
      font-weight: 600;
    }
  }
}

.logout-button {
  margin-top: 24rpx;
}
</style>
