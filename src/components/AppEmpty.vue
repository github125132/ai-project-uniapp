<template>
  <view class="app-empty">
    <view class="app-empty__icon">{{ icon }}</view>
    <view class="app-empty__title">{{ title }}</view>
    <view v-if="description" class="app-empty__desc">{{ description }}</view>
  </view>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    icon?: string
    title?: string
    description?: string
  }>(),
  {
    icon: '—',
    title: '暂无数据',
    description: ''
  }
)
</script>

<style lang="scss" scoped>
.app-empty {
  padding: 64rpx 24rpx;
  text-align: center;

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 88rpx;
    height: 88rpx;
    border-radius: 50%;
    background: $color-primary-soft;
    color: $color-primary;
    font-size: 36rpx;
    font-weight: 700;
  }

  &__title {
    margin-top: 22rpx;
    color: $color-text;
    font-size: 28rpx;
    font-weight: 600;
  }

  &__desc {
    margin-top: 8rpx;
    color: $color-text-secondary;
    font-size: 24rpx;
    line-height: 36rpx;
  }
}
</style>
