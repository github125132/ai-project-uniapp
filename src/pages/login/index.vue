<template>
  <view class="login-page">
    <view class="login-hero">
      <view class="login-hero__badge">{{ app.shortName }}</view>
      <view class="login-hero__title">{{ app.name }}</view>
      <view class="login-hero__subtitle">移动巡检、现场留痕、合规协同</view>
    </view>

    <view class="login-panel">
      <view class="login-panel__title">短信验证码登录</view>
      <view class="login-panel__subtitle">使用基地人员手机号进入移动工作台</view>

      <wd-form ref="formRef" :model="form">
        <wd-cell-group border>
          <wd-input
            v-model="form.mobile"
            label="手机号"
            prop="mobile"
            type="number"
            clearable
            placeholder="请输入手机号"
          />
          <wd-input
            v-model="form.code"
            label="验证码"
            prop="code"
            type="number"
            clearable
            placeholder="请输入验证码"
          >
            <template #suffix>
              <wd-button size="small" plain :disabled="countdown > 0 || sending" @click="handleSendCode">
                {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
              </wd-button>
            </template>
          </wd-input>
        </wd-cell-group>
      </wd-form>

      <wd-button block round type="primary" custom-class="login-button" :loading="loading" @click="handleLogin">
        登录
      </wd-button>

      <view class="login-tip">登录即代表已获得基地移动端使用授权</view>
    </view>

    <wd-toast />
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'
import { toast } from '@/utils/feedback'

const authStore = useAuthStore()
const app = useAppStore()
const formRef = ref()
const loading = ref(false)
const sending = ref(false)
const countdown = ref(0)
const form = reactive({
  mobile: '',
  code: ''
})

let timer: ReturnType<typeof setInterval> | null = null

function validateMobile() {
  if (!/^1[3-9]\d{9}$/.test(form.mobile)) {
    toast('请输入正确的手机号')
    return false
  }
  return true
}

function validateCode() {
  if (!/^\d{4,6}$/.test(form.code)) {
    toast('请输入4-6位数字验证码')
    return false
  }
  return true
}

function startCountdown() {
  countdown.value = 60
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0 && timer) {
      clearInterval(timer)
      timer = null
    }
  }, 1000)
}

async function handleSendCode() {
  if (!validateMobile()) return

  sending.value = true
  try {
    await authStore.sendSmsCode(form.mobile)
    toast('验证码已发送', 'success')
    startCountdown()
  } finally {
    sending.value = false
  }
}

async function handleLogin() {
  if (!validateMobile() || !validateCode()) return

  loading.value = true
  try {
    await authStore.smsLogin(form.mobile, form.code)
    uni.switchTab({ url: '/pages/workbench/index' })
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  padding: 96rpx 32rpx 48rpx;
  background:
    linear-gradient(180deg, rgba(23, 138, 85, 0.14) 0%, rgba(245, 248, 246, 0) 45%),
    $color-page;
}

.login-hero {
  padding: 32rpx 0 56rpx;

  &__badge {
    display: inline-flex;
    align-items: center;
    height: 48rpx;
    padding: 0 22rpx;
    border-radius: 999rpx;
    background: $color-primary-soft;
    color: $color-primary-dark;
    font-size: 24rpx;
    font-weight: 700;
  }

  &__title {
    margin-top: 28rpx;
    color: $color-text;
    font-size: 48rpx;
    font-weight: 800;
    line-height: 64rpx;
  }

  &__subtitle {
    margin-top: 14rpx;
    color: $color-text-secondary;
    font-size: 28rpx;
  }
}

.login-panel {
  padding: 36rpx 28rpx 32rpx;
  border-radius: 28rpx;
  background: $color-white;
  box-shadow: $shadow-card;

  &__title {
    color: $color-text;
    font-size: 36rpx;
    font-weight: 800;
  }

  &__subtitle {
    margin: 8rpx 0 28rpx;
    color: $color-text-secondary;
    font-size: 24rpx;
  }
}

.login-button {
  margin-top: 36rpx;
}

.login-tip {
  margin-top: 24rpx;
  color: $color-text-muted;
  font-size: 22rpx;
  text-align: center;
}
</style>
