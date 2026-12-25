<template>
  <view class="notice-stack" :style="themeStyle">
    <view v-for="item in notices" :key="item.id" class="notice-item" @tap="remove(item.id)">
      <view class="notice-icon">{{item.icon}}</view>
      <view class="notice-main">
        <view class="notice-title">{{item.title}}</view>
        <view v-if="item.desc" class="notice-desc">{{item.desc}}</view>
      </view>
      <view class="notice-close">×</view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    themeStyle: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      notices: []
    }
  },
  methods: {
    push(notice) {
      const id = 'n_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)
      const list = this.notices.concat([Object.assign({ id: id }, notice)])
      this.notices = list.slice(-3)
      const self = this
      setTimeout(function () {
        self.remove(id)
      }, 3200)
    },
    remove(id) {
      this.notices = this.notices.filter(function (n) {
        return n.id !== id
      })
    },
    clear() {
      this.notices = []
    }
  }
}
</script>

<style scoped>
.notice-stack {
  position: fixed;
  left: 24rpx;
  right: 24rpx;
  top: 20rpx;
  z-index: 200;
  pointer-events: none;
}

.notice-item {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 20rpx;
  padding: 20rpx 24rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 10rpx 30rpx rgba(120, 80, 30, 0.16);
  border-left: 8rpx solid var(--primary);
  pointer-events: auto;
  animation: noticeIn 0.28s ease-out;
}

.notice-icon {
  font-size: 48rpx;
  line-height: 1;
  margin-right: 18rpx;
}

.notice-main {
  flex: 1;
}

.notice-title {
  font-size: 28rpx;
  font-weight: 700;
  color: #2f3542;
}

.notice-desc {
  font-size: 22rpx;
  color: #747d8c;
  margin-top: 6rpx;
  line-height: 1.4;
}

.notice-close {
  font-size: 32rpx;
  color: #c8ccd2;
  margin-left: 16rpx;
  padding: 0 8rpx;
}

@keyframes noticeIn {
  0% { opacity: 0; transform: translateY(-30rpx); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>
