<template>
  <view v-if="visible" class="mask center" :style="themeStyle" @tap="cancel">
    <view class="gate-modal" @tap.stop="noop">
      <view class="gate-head">
        <view class="gate-emoji">{{ mode === 'setup' ? '🔐' : '🔒' }}</view>
        <view class="gate-title">{{ mode === 'setup' ? (hasPin ? '修改家长密码' : '设置家长密码') : '家长验证' }}</view>
      </view>
      <view class="gate-body">
        <view class="gate-desc">{{ mode === 'setup' ? '设置 4 位数字密码，之后新增/修改任务奖励、补卡和重置数据需要验证' : '请输入 4 位家长密码，以继续操作' }}</view>
        <input class="gate-input" type="number" password maxlength="4" :value="pin" @input="onPinInput" :placeholder="mode === 'setup' ? '设置 4 位数字密码' : '输入 4 位数字密码'" cursor-spacing="20" />
        <block v-if="mode === 'setup'">
          <view class="gate-desc gate-confirm-label">再次输入确认</view>
          <input class="gate-input" type="number" password maxlength="4" :value="pin2" @input="onPin2Input" placeholder="再次输入 4 位数字密码" cursor-spacing="20" />
        </block>
        <view v-if="error" class="gate-error">{{error}}</view>
        <view class="modal-actions">
          <view class="btn btn-ghost" @tap="cancel">取消</view>
          <view class="btn btn-primary" @tap="submit">{{ mode === 'setup' ? '保存' : '验证并继续' }}</view>
        </view>
        <view v-if="mode === 'verify'" class="gate-forgot" @tap="forgot">忘记密码？重置全部数据</view>
      </view>
    </view>
  </view>
</template>

<script>
import store from '@/utils/store'

export default {
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    themeStyle: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      mode: 'verify',
      hasPin: false,
      pin: '',
      pin2: '',
      error: '',
      pendingAction: null
    }
  },
  methods: {
    noop() {},
    onPinInput(e) {
      this.pin = e.detail.value
      this.error = ''
    },
    onPin2Input(e) {
      this.pin2 = e.detail.value
      this.error = ''
    },
    request(action) {
      this.pendingAction = action || null
      this.hasPin = store.hasParentPin()
      this.mode = this.hasPin ? 'verify' : 'setup'
      this.pin = ''
      this.pin2 = ''
      this.error = ''
      this.$emit('update:visible', true)
    },
    setupPin() {
      this.pendingAction = null
      this.hasPin = store.hasParentPin()
      this.mode = 'setup'
      this.pin = ''
      this.pin2 = ''
      this.error = ''
      this.$emit('update:visible', true)
    },
    cancel() {
      this.pendingAction = null
      this.$emit('update:visible', false)
    },
    submit() {
      if (this.mode === 'setup') {
        if (!/^\d{4}$/.test(this.pin)) {
          this.error = '请输入 4 位数字密码'
          return
        }
        if (this.pin !== this.pin2) {
          this.error = '两次输入的密码不一致'
          return
        }
        store.setParentPin(this.pin)
        const action = this.pendingAction
        this.pendingAction = null
        this.$emit('update:visible', false)
        this.$emit('changed')
        if (action) {
          action()
        } else {
          uni.showToast({ title: this.hasPin ? '家长密码已更新' : '家长密码已设置', icon: 'none' })
        }
        return
      }

      if (!store.verifyParentPin(this.pin)) {
        this.error = '密码不正确，请重试'
        this.pin = ''
        return
      }
      const action = this.pendingAction
      this.pendingAction = null
      this.$emit('update:visible', false)
      this.$emit('changed')
      if (action) action()
    },
    forgot() {
      const self = this
      uni.showModal({
        title: '忘记家长密码',
        content: '将清空所有任务、奖励、星星和记录，并清除家长密码，确定吗？',
        confirmText: '重置',
        confirmColor: '#e05a5a',
        success(res) {
          if (!res.confirm) return
          store.resetAll({ clearParent: true })
          self.pendingAction = null
          self.$emit('update:visible', false)
          self.$emit('changed')
          uni.showToast({ title: '已重置数据并清除密码', icon: 'none' })
        }
      })
    }
  }
}
</script>

<style scoped>
.gate-modal {
  width: 600rpx;
  background: #fff;
  border-radius: 32rpx;
  overflow: hidden;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.16);
}

.gate-head {
  background: linear-gradient(135deg, var(--grad-start), var(--grad-end));
  padding: 32rpx 32rpx 28rpx;
  text-align: center;
  color: #fff;
}

.gate-emoji {
  font-size: 60rpx;
  line-height: 1.2;
}

.gate-title {
  font-size: 34rpx;
  font-weight: 700;
  margin-top: 8rpx;
}

.gate-body {
  padding: 32rpx 36rpx 36rpx;
}

.gate-desc {
  font-size: 25rpx;
  color: #747d8c;
  line-height: 1.5;
  margin-bottom: 20rpx;
}

.gate-confirm-label {
  margin-top: 24rpx;
}

.gate-input {
  width: 100%;
  height: 84rpx;
  background: var(--tint);
  border-radius: 16rpx;
  padding: 0 24rpx;
  box-sizing: border-box;
  font-size: 32rpx;
  letter-spacing: 8rpx;
  color: #2f3542;
}

.gate-error {
  font-size: 24rpx;
  color: #e05a5a;
  margin-top: 16rpx;
  text-align: center;
}

.gate-forgot {
  font-size: 22rpx;
  color: #a0a4ab;
  text-align: center;
  margin-top: 24rpx;
}
</style>
