<template>
  <view class="app-error">
    <view class="app-error__mark">!</view>
    <view class="app-error__title">{{ title }}</view>
    <view class="app-error__desc">{{ description }}</view>
    <wd-button v-if="buttonText" custom-class="app-error__button" type="primary" @click="$emit('retry')">
      {{ buttonText }}
    </wd-button>
  </view>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    description?: string
    buttonText?: string
  }>(),
  {
    title: '页面异常',
    description: '请稍后重试',
    buttonText: '重试'
  }
)

defineEmits<{
  retry: []
}>()
</script>

<style lang="scss" scoped>
.app-error {
  padding: 96rpx 36rpx;
  text-align: center;

  &__mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 88rpx;
    height: 88rpx;
    border-radius: 50%;
    background: #fff4e5;
    color: $color-warning;
    font-size: 44rpx;
    font-weight: 800;
  }

  &__title {
    margin-top: 22rpx;
    color: $color-text;
    font-size: 32rpx;
    font-weight: 700;
  }

  &__desc {
    margin-top: 8rpx;
    color: $color-text-secondary;
    font-size: 24rpx;
  }

  &__button {
    margin-top: 32rpx;
  }
}
</style>
